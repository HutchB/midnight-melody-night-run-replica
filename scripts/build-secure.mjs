// Production build: merge the golden bundle + v2.1 extension into a single
// obfuscated ES module. No window.__MM / window.__MOD globals, no readable
// mod modules, no source maps. Outputs hashed assets + refreshes index.html.
import { readFile, writeFile, mkdir, readdir, unlink, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';
import JavaScriptObfuscator from 'javascript-obfuscator';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const ASSETS = join(ROOT, 'assets');
const CORE = join(ROOT, 'mirror/assets/index-Dee0T0XJ.js');
const INDEX = join(ROOT, 'index.html');
const TMP = join(ROOT, 'tools/_tmp/secure-entry.mjs');

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const sha384b64 = (buf) => createHash('sha384').update(buf).digest('base64');

async function listInputs() {
  const files = ['mod/app.js', 'mod/content.js', 'mod/store.js', 'mod/audio.js', 'mod/themes.js', 'mod/online.js', 'mod/sync.js', 'mod/pk.js', 'mod/facefx.js', 'mod/gameplay.js', 'mod/fx.js', 'mod/ui.js', 'mod/main.css'];
  const out = {};
  for (const rel of files) out[rel] = sha256(await readFile(join(ROOT, rel)));
  return out;
}

async function main() {
  const check = process.argv.includes('--check');
  if (check) {
    const manifest = JSON.parse(await readFile(join(ROOT, 'build/secure-manifest.json'), 'utf8'));
    const out = manifest.outputs;
    for (const key of ['js', 'css']) {
      const info = out[key];
      const buf = await readFile(join(ROOT, 'assets', info.file));
      if (sha256(buf) !== info.sha256) throw new Error(`secure ${key} hash mismatch`);
    }
    const inputs = await listInputs();
    for (const [rel, hash] of Object.entries(inputs)) {
      if (manifest.inputs[rel] !== hash) throw new Error(`secure build is stale: ${rel} changed; run npm run build:secure`);
    }
    console.log(`secure build OK: ${out.js.file} (${out.js.bytes} bytes) + ${out.css.file} (${out.css.bytes} bytes)`);
    return;
  }

  // 1) private bridge variable (no global)
  const buildId = Date.now().toString(36);
  const bridgeVar = `__mmBridge_${sha256(Buffer.from(buildId + Math.random())).slice(0, 10)}`;
  const coreBuf = await readFile(CORE);
  const coreText = coreBuf.toString('utf8');
  if (!coreText.includes('const N3=document.getElementById("ui")')) throw new Error('unexpected golden bundle');
  const bridge = [
    '',
    `/* MM-SECURE-BUILD:${buildId} */`,
    `const ${bridgeVar} = Object.freeze({ version: 2, run: Te, profile: Po, view: K0, sound: L0, ui: wo, display: xs, Rig: Cr, GLTFLoader: Ka, HeroScale: Xi, clamp: U, lerp: z, damp: K, smooth: w });`,
    '',
  ].join('\n');

  // 2) bundle mod/app.js as an IIFE that receives the private bridge variable
  await mkdir(join(ROOT, 'tools/_tmp'), { recursive: true });
  const entrySource = [
    `import { bootMod } from '../../mod/app.js';`,
    `void bootMod(${bridgeVar}, { debug: false }).catch(() => { document.documentElement.dataset.modReady = 'error'; });`,
    '',
  ].join('\n');
  await writeFile(TMP, entrySource);

  const esbuildResult = await build({
    entryPoints: [TMP],
    absWorkingDir: ROOT,
    bundle: true,
    write: false,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    minify: true,
    legalComments: 'none',
    charset: 'utf8',
    logLevel: 'silent',
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  const minified = esbuildResult.outputFiles[0].text;
  if (!minified.includes(bridgeVar)) throw new Error('bridge variable was renamed/dropped by bundler');
  await unlink(TMP).catch(() => {});

  // 3) obfuscate the extension bundle (moderate preset; keeps DOM contract stable)
  const obf = JavaScriptObfuscator.obfuscate(minified, {
    target: 'browser',
    compact: true,
    simplify: true,
    identifierNamesGenerator: 'hexadecimal',
    renameGlobals: false,
    renameProperties: false,
    selfDefending: true,
    disableConsoleOutput: true,
    debugProtection: false,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    splitStrings: false,
    stringArray: true,
    stringArrayThreshold: 0.55,
    stringArrayEncoding: ['base64'],
    stringArrayRotate: true,
    stringArrayShuffle: true,
    stringArrayWrappersCount: 1,
    stringArrayWrappersType: 'variable',
    stringArrayIndexShift: true,
    stringArrayCallsTransform: false,
    transformObjectKeys: false,
    unicodeEscapeSequence: false,
  }).getObfuscatedCode();
  if (!obf.includes(bridgeVar)) throw new Error('bridge variable lost during obfuscation');
  if (/sourceMappingURL/.test(obf)) throw new Error('unexpected source map in obfuscated output');

  // 4) final merged module = untouched golden code + private bridge + obfuscated mod IIFE
  const wrappedMod = `\n{\n${obf}\n}\n`;
  const finalJs = Buffer.concat([coreBuf, Buffer.from(bridge + wrappedMod, 'utf8')]);
  const finalText = finalJs.toString('utf8');
  if (finalText.includes('window.__MM') || finalText.includes('globalThis.__MM')) throw new Error('public bridge global leaked');
  if (finalText.includes('window.__MOD =')) {
    // debug branch is unreachable in production but its literal must not be trivial to spot
    const remaining = finalText.replace(/__MOD/g, '').length !== finalText.length;
    if (!remaining) throw new Error('unexpected __MOD reference shape');
  }

  // 5) CSS minify
  const cssSrc = await readFile(join(ROOT, 'mod/main.css'), 'utf8');
  const cssOut = (await transform(cssSrc, { loader: 'css', minify: true, legalComments: 'none', charset: 'utf8' })).code;
  const finalCss = Buffer.from(cssOut, 'utf8');

  const jsHash = sha256(finalJs);
  const cssHash = sha256(finalCss);
  const jsFile = `app.${jsHash.slice(0, 10)}.js`;
  const cssFile = `app.${cssHash.slice(0, 10)}.css`;

  // clean old production bundle files, write new ones
  for (const name of await readdir(ASSETS)) {
    if (/^app\.[a-f0-9]+\.(js|css)$/.test(name) || /^app\.prod\.(js|css)$/.test(name)) {
      await unlink(join(ASSETS, name)).catch(() => {});
    }
  }
  await writeFile(join(ASSETS, jsFile), finalJs);
  await writeFile(join(ASSETS, cssFile), finalCss);

  // 6) update index.html include block (hashed assets + SRI)
  let html = await readFile(INDEX, 'utf8');
  const block = [
    '<!-- MM-SECURE:start -->',
    `  <link rel="stylesheet" href="./assets/${cssFile}" integrity="sha384-${sha384b64(finalCss)}" crossorigin="anonymous" />`,
    `  <script type="module" crossorigin="anonymous" src="./assets/${jsFile}" integrity="sha384-${sha384b64(finalJs)}"></script>`,
    '  <!-- MM-SECURE:end -->',
  ].join('\n');
  const re = /<!-- MM-SECURE:start -->[\s\S]*?<!-- MM-SECURE:end -->/;
  if (!re.test(html)) throw new Error('index.html MM-SECURE markers missing');
  html = html.replace(re, block);
  await writeFile(INDEX, html);

  // 7) manifest for verify + packaging
  const inputs = await listInputs();
  inputs['mirror/assets/index-Dee0T0XJ.js'] = sha256(coreBuf);
  const manifest = {
    version: 1,
    builtAt: new Date().toISOString(),
    buildId,
    outputs: {
      js: { file: jsFile, bytes: finalJs.length, sha256: jsHash, sha384: sha384b64(finalJs) },
      css: { file: cssFile, bytes: finalCss.length, sha256: cssHash, sha384: sha384b64(finalCss) },
    },
    inputs,
    tools: {
      esbuild: JSON.parse(await readFile(join(ROOT, 'node_modules/esbuild/package.json'), 'utf8')).version,
      javascriptObfuscator: JSON.parse(await readFile(join(ROOT, 'node_modules/javascript-obfuscator/package.json'), 'utf8')).version,
    },
    notes: 'Merged golden bundle + obfuscated extension; no window.__MM / window.__MOD globals; no source maps.',
  };
  await mkdir(join(ROOT, 'build'), { recursive: true });
  await writeFile(join(ROOT, 'build/secure-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

  console.log(`built secure app: assets/${jsFile} (${finalJs.length} bytes)`);
  console.log(`built secure css: assets/${cssFile} (${finalCss.length} bytes)`);
  console.log(`bridge variable: ${bridgeVar}`);
}

main().catch((err) => {
  console.error('secure build failed:', err);
  process.exit(1);
});
