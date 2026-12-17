// Assemble a deploy-only directory (dist/) with nothing but the public
// runtime surface: index.html + public assets + server.mjs.
// Source docs, analysis, mirror, dev bundles, mod sources and QA tools are
// intentionally excluded.
import { readFile, writeFile, mkdir, rm, readdir, copyFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

const DEV_BUNDLES = new Set(['index-Dee0T0XJ.js', 'index-Dee0T0XJ.v2.js']);

async function main() {
  const check = process.argv.includes('--check');
  if (check) {
    const manifest = JSON.parse(await readFile(join(ROOT, 'build/secure-manifest.json'), 'utf8'));
    const inputs = ['mod/app.js', 'mod/content.js', 'mod/store.js', 'mod/audio.js', 'mod/themes.js', 'mod/online.js', 'mod/sync.js', 'mod/pk.js', 'mod/facefx.js', 'mod/gameplay.js', 'mod/fx.js', 'mod/ui.js', 'mod/main.css'];
    for (const rel of inputs) {
      const hash = sha256(await readFile(join(ROOT, rel)));
      if (manifest.inputs[rel] !== hash) throw new Error(`secure build is stale: ${rel} changed; run npm run build:secure`);
    }
    const html = await readFile(join(ROOT, 'index.html'), 'utf8');
    if (!html.includes(`./assets/${manifest.outputs.js.file}`) || html.includes('index-Dee0T0XJ')) {
      throw new Error('index.html is not pointing at the secure bundle');
    }
    console.log('package-public inputs OK');
    return;
  }

  // Require a fresh secure build before packaging.
  await mainCheckFresh();

  await rm(DIST, { recursive: true, force: true });
  await mkdir(join(DIST, 'assets'), { recursive: true });

  const html = await readFile(join(ROOT, 'index.html'));
  const htmlText = html.toString('utf8');
  if (htmlText.includes('index-Dee0T0XJ') || htmlText.includes('./mod/')) {
    throw new Error('index.html still references development sources');
  }
  await writeFile(join(DIST, 'index.html'), html);
  await copyFile(join(ROOT, 'server.mjs'), join(DIST, 'server.mjs'));

  let copied = 0;
  let bytes = 0;
  for (const name of await readdir(join(ROOT, 'assets'))) {
    if (DEV_BUNDLES.has(name)) continue;
    if (name.endsWith('.map')) continue;
    if (!/^[A-Za-z0-9._-]+$/.test(name)) continue;
    const src = join(ROOT, 'assets', name);
    const info = await stat(src);
    if (!info.isFile()) continue;
    await copyFile(src, join(DIST, 'assets', name));
    copied += 1;
    bytes += info.size;
  }

  const pkg = {
    name: 'midnight-melody-night-run-public',
    version: '1.0.0',
    private: true,
    type: 'module',
    scripts: { start: 'node server.mjs' },
  };
  await writeFile(join(DIST, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');

  for (const forbidden of ['mod', 'docs', 'analysis', 'mirror', 'tools', 'scripts', 'build', 'data', 'qa.html', 'README.md', 'manifest.json']) {
    try {
      await stat(join(DIST, forbidden));
      throw new Error(`forbidden path leaked into dist: ${forbidden}`);
    } catch (err) {
      if (err?.code !== 'ENOENT') throw err;
    }
  }
  console.log(`dist/ ready: index.html + server.mjs + ${copied} public assets (${(bytes / 1024 / 1024).toFixed(1)} MB)`);
}

async function mainCheckFresh() {
  const manifest = JSON.parse(await readFile(join(ROOT, 'build/secure-manifest.json'), 'utf8'));
  const inputs = ['mod/app.js', 'mod/content.js', 'mod/store.js', 'mod/audio.js', 'mod/themes.js', 'mod/online.js', 'mod/sync.js', 'mod/pk.js', 'mod/facefx.js', 'mod/gameplay.js', 'mod/fx.js', 'mod/ui.js', 'mod/main.css'];
  for (const rel of inputs) {
    const hash = sha256(await readFile(join(ROOT, rel)));
    if (manifest.inputs[rel] !== hash) throw new Error(`secure build is stale: ${rel} changed; run npm run build:secure`);
  }
  for (const key of ['js', 'css']) {
    const info = manifest.outputs[key];
    const buf = await readFile(join(ROOT, 'assets', info.file));
    if (sha256(buf) !== info.sha256) throw new Error(`secure ${key} output was modified: ${info.file}`);
  }
}

main().catch((err) => {
  console.error('package-public failed:', err.message || err);
  process.exit(1);
});
