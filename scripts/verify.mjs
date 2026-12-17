// Zero-dependency integrity check for the local replica + v2 extension layer.
// - re-hashes every baseline file recorded in manifest.json
// - proves the 29 golden runtime assets stay byte-identical to mirror/assets/
// - checks the bridged v2 bundle is a deterministic build of the golden bundle
// - checks index.html only references local files and all v2 modules exist
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { checkRuntime } from './runtime-build.mjs';

const root = process.cwd();
const failures = [];
const sha = (data) => createHash('sha256').update(data).digest('hex');

const manifest = JSON.parse(await readFile(join(root, 'manifest.json'), 'utf8'));
let checked = 0;
for (const entry of manifest.files) {
  try {
    const data = await readFile(join(root, entry.path));
    const digest = sha(data);
    if (data.length !== entry.bytes || digest !== entry.sha256) {
      failures.push(`hash mismatch: ${entry.path}`);
    }
    checked++;
  } catch (e) {
    failures.push(`missing: ${entry.path} (${e.code || e.message})`);
  }
}

const assets = manifest.files.filter((f) => f.path.startsWith('mirror/assets/'));
for (const entry of assets) {
  const runtimePath = entry.path.replace(/^mirror\//, '');
  try {
    const data = await readFile(join(root, runtimePath));
    if (data.length !== entry.bytes || sha(data) !== entry.sha256) {
      failures.push(`runtime baseline asset differs from mirror: ${runtimePath}`);
    }
  } catch {
    failures.push(`missing runtime baseline asset: ${runtimePath}`);
  }
}

const html = await readFile(join(root, 'index.html'), 'utf8');
if (/cdn-cgi|challenge-platform/.test(html)) failures.push('index.html still contains a Cloudflare script');
if (!html.includes('name="robots" content="noindex,nofollow"')) failures.push('index.html is missing noindex');
if (html.includes('src="http') || html.includes('href="http')) failures.push('index.html loads a remote resource');
// QA-only dev page must exist for the isolated QA server, using readable modules.
try {
  const qaHtml = await readFile(join(root, 'qa.html'), 'utf8');
  for (const needle of ['./assets/index-Dee0T0XJ.v2.js', './mod/main.js', './mod/main.css']) {
    if (!qaHtml.includes(needle)) failures.push(`qa.html does not load ${needle}`);
  }
  if (html.includes('mm-qa-page')) failures.push('production index.html must not be the QA page');
} catch {
  failures.push('qa.html missing');
}

const refs = [...html.matchAll(/(?:src|href)="\.\/((?:assets|mod)\/[^"]+)"/g)].map((m) => m[1]);
for (const rel of new Set(refs)) {
  try {
    const info = await stat(join(root, rel));
    if (!info.isFile()) throw new Error('not a file');
  } catch {
    failures.push(`index.html references missing file: ${rel}`);
  }
}

const runtime = await checkRuntime();
if (!runtime.ok) failures.push(`v2 runtime bridge is stale: ${runtime.reason || runtime.actualSha}`);

// Secure production build: manifest, hashed outputs, freshness, SRI refs, no dev leaks.
let secureInfo = 'missing';
try {
  const secure = JSON.parse(await readFile(join(root, 'build/secure-manifest.json'), 'utf8'));
  const out = secure.outputs || {};
  let outputsOk = true;
  for (const key of ['js', 'css']) {
    const info = out[key];
    if (!info) { failures.push(`secure manifest missing ${key} output`); outputsOk = false; continue; }
    try {
      const buf = await readFile(join(root, 'assets', info.file));
      if (buf.length !== info.bytes || sha(buf) !== info.sha256) {
        failures.push(`secure ${key} output hash mismatch: ${info.file}`);
        outputsOk = false;
      }
    } catch {
      failures.push(`secure ${key} output missing: ${info.file}`);
      outputsOk = false;
    }
  }
  for (const [rel, expected] of Object.entries(secure.inputs || {})) {
    try {
      const buf = await readFile(join(root, rel));
      if (sha(buf) !== expected) {
        failures.push(`secure build stale: ${rel} changed; run npm run build:secure`);
        outputsOk = false;
      }
    } catch {
      failures.push(`secure build input missing: ${rel}`);
      outputsOk = false;
    }
  }
  if (out.js && !html.includes(`./assets/${out.js.file}`)) { failures.push('index.html does not load secure app js'); outputsOk = false; }
  if (out.css && !html.includes(`./assets/${out.css.file}`)) { failures.push('index.html does not load secure app css'); outputsOk = false; }
  if (html.includes('index-Dee0T0XJ')) { failures.push('index.html references a readable dev bundle'); outputsOk = false; }
  if (html.includes('./mod/')) { failures.push('index.html references readable mod sources'); outputsOk = false; }
  if (html.includes('integrity="sha384-')) {
    // good — SRI present
  } else { failures.push('index.html is missing SRI integrity attributes'); outputsOk = false; }
  secureInfo = outputsOk && out.js ? `OK (${out.js.file}, ${out.js.bytes} bytes)` : 'FAILED';
} catch {
  failures.push('build/secure-manifest.json missing; run npm run build:secure');
}

const extraChars = ['moonwing', 'wonton', 'chacha', 'redvan', 'star', 'eggtart', 'dingding', 'tongsu', 'nightingale'];
const customChars = ['doubao', 'dounailong', 'whalegirl'];
const FACE_STATES = ['neutral', 'half', 'closed', 'left', 'right', 'talk1', 'talk2', 'happy'];
const expressionChars = ['dounailong', 'whalegirl'];
const v2Required = [
  'mod/content.js',
  'mod/store.js',
  'mod/audio.js',
  'mod/themes.js',
  'mod/online.js',
  'mod/sync.js',
  'mod/pk.js',
  'mod/facefx.js',
  'mod/gameplay.js',
  'mod/fx.js',
  'mod/ui.js',
  'mod/app.js',
  'mod/main.js',
  'mod/main.css',
  'assets/avatar-melody.webp',
  ...extraChars.map((id) => `assets/avatar-${id}.webp`),
  ...extraChars.map((id) => `assets/char-${id}.glb`),
  ...customChars.map((id) => `assets/avatar-${id}.webp`),
  ...customChars.map((id) => `assets/char-${id}.glb`),
  ...['melody', ...extraChars, ...customChars].flatMap((id) => ['start', 'finish', 'board', 'egg', 'poke'].map((ev) => `assets/voice-${id}-${ev}.mp3`)),
  ...customChars.flatMap((id) => FACE_STATES.map((st) => `assets/face-${id}-${st}.png`)),
  ...expressionChars.map((id) => `assets/expression-${id}.webp`),
];
for (const rel of v2Required) {
  try {
    const info = await stat(join(root, rel));
    if (!info.isFile() || info.size === 0) throw new Error('empty/missing');
  } catch {
    failures.push(`missing v2 file: ${rel}`);
  }
}

// 3D signatures: every derived GLB must have bone-attached accessory meshes.
let accOk = 0;
let accParts = 0;
for (const id of extraChars) {
  try {
    const buf = await readFile(join(root, `assets/char-${id}.glb`));
    if (buf.toString('utf8', 0, 4) !== 'glTF') throw new Error('bad magic');
    const jsonLen = buf.readUInt32LE(12);
    const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
    const parts = (gltf.nodes || []).filter((n) => String(n.name || '').startsWith(`acc-${id}-`)).length;
    const missing = parts < 6 || !gltf.extras?.mmAccBase;
    if (missing) throw new Error(`only ${parts} accessory nodes`);
    accOk += 1;
    accParts += parts;
  } catch (err) {
    failures.push(`3D accessories invalid for ${id}: ${err.message}`);
  }
}
console.log(`3D signature accessories : ${accOk}/${extraChars.length} characters (${accParts} baked parts)`);

// Hybrid sculpt-grade characters: built on the original hand-sculpted
// Melody / BlueRose rigs (_FABRIC attribute + portrait expression-map face
// shader), with dedicated recolors, merged sculpted head or 3D accessories.
let customOk = 0;
const customInfo = [];
for (const id of customChars) {
  try {
    const buf = await readFile(join(root, `assets/char-${id}.glb`));
    if (buf.toString('utf8', 0, 4) !== 'glTF') throw new Error('bad magic');
    const jsonLen = buf.readUInt32LE(12);
    const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
    const joints = gltf.skins?.[0]?.joints?.length || 0;
    const primsArr = (gltf.meshes || []).flatMap((m) => m.primitives || []);
    const prims = primsArr.length;
    const mats = gltf.materials?.length || 0;
    const hasFabric = primsArr.some((p) => p.attributes && ('_FABRIC' in p.attributes || '_fabric' in p.attributes));
    const hasLegacyFace = (gltf.materials || []).some((m) => /^face/i.test(String(m.name || '')));
    const hasExpr = !expressionChars.includes(id) || existsSync(join(root, `assets/expression-${id}.webp`));
    const faceOk = hasFabric && (hasLegacyFace || hasExpr);
    const boneNames = new Set((gltf.skins?.[0]?.joints || []).map((i) => gltf.nodes[i]?.name));
    const needBones = ['pelvis', 'chest', 'head', 'upper_r', 'elbow_r', 'palm_r', 'hip_r', 'knee_r', 'ankle_r', 'toe_r'];
    const bad = joints < 59 || prims < 1 || mats < 1 || !hasFabric || !faceOk || needBones.some((b) => !boneNames.has(b)) || (gltf.animations?.length || 0) !== 0;
    if (bad) throw new Error(`joints=${joints} prims=${prims} mats=${mats} fabric=${hasFabric} face=${faceOk}`);
    customOk += 1;
    customInfo.push(`${id}(${prims}p/${mats}m/${joints}b)`);
  } catch (err) {
    failures.push(`custom 3D model invalid for ${id}: ${err.message}`);
  }
}
console.log(`3D hybrid sculpt characters: ${customOk}/${customChars.length} characters OK ${customInfo.join(' ')}`);

console.log(`baseline manifest files : ${checked}/${manifest.files.length}`);
console.log(`golden asset parity     : ${assets.length}/${assets.length}`);
console.log(`v2 runtime bridge       : ${runtime.ok ? 'OK' : 'STALE'} (${runtime.bytes || 0} bytes, sha256 ${String(runtime.expectedSha || '').slice(0, 12)}…)`);
console.log(`v2 modules + assets     : ${v2Required.length}/${v2Required.length}`);
console.log(`secure production build : ${secureInfo}`);
console.log(`index.html local refs   : ${new Set(refs).size}`);
if (failures.length) {
  console.error('\nFAILED:');
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('\nOK — golden replica intact, v2 bridge deterministic and extension layer complete.');
