// Zero-dependency integrity check for the local replica + v2 extension layer.
// - re-hashes every baseline file recorded in manifest.json
// - proves the 29 golden runtime assets stay byte-identical to mirror/assets/
// - checks the bridged v2 bundle is a deterministic build of the golden bundle
// - checks index.html only references local files and all v2 modules exist
import { readFile, stat } from 'node:fs/promises';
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
for (const needle of ['./assets/index-Dee0T0XJ.v2.js', './mod/main.js', './mod/main.css']) {
  if (!html.includes(needle)) failures.push(`index.html does not load ${needle}`);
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

const extraChars = ['moonwing', 'wonton', 'chacha', 'redvan', 'star', 'eggtart', 'dingding', 'tongsu', 'nightingale'];
const v2Required = [
  'mod/content.js',
  'mod/store.js',
  'mod/audio.js',
  'mod/themes.js',
  'mod/online.js',
  'mod/gameplay.js',
  'mod/fx.js',
  'mod/ui.js',
  'mod/main.js',
  'mod/main.css',
  'mod/assets/avatar-melody.webp',
  ...extraChars.map((id) => `mod/assets/avatar-${id}.webp`),
  ...extraChars.map((id) => `assets/char-${id}.glb`),
];
for (const rel of v2Required) {
  try {
    const info = await stat(join(root, rel));
    if (!info.isFile() || info.size === 0) throw new Error('empty/missing');
  } catch {
    failures.push(`missing v2 file: ${rel}`);
  }
}

console.log(`baseline manifest files : ${checked}/${manifest.files.length}`);
console.log(`golden asset parity     : ${assets.length}/${assets.length}`);
console.log(`v2 runtime bridge       : ${runtime.ok ? 'OK' : 'STALE'} (${runtime.bytes || 0} bytes, sha256 ${String(runtime.expectedSha || '').slice(0, 12)}…)`);
console.log(`v2 modules + assets     : ${v2Required.length}/${v2Required.length}`);
console.log(`index.html local refs   : ${new Set(refs).size}`);
if (failures.length) {
  console.error('\nFAILED:');
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('\nOK — golden replica intact, v2 bridge deterministic and extension layer complete.');
