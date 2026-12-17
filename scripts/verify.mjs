// Zero-dependency integrity check for the local replica.
// - re-hashes every file recorded in manifest.json
// - proves runtime assets/ is byte-identical to evidence mirror/assets/
// - checks index.html is self-contained (no runtime network references)
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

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
      failures.push(`runtime asset differs from mirror: ${runtimePath}`);
    }
  } catch {
    failures.push(`missing runtime asset: ${runtimePath}`);
  }
}

const html = await readFile(join(root, 'index.html'), 'utf8');
if (/cdn-cgi|challenge-platform/.test(html)) failures.push('index.html still contains a Cloudflare script');
if (!html.includes('name="robots" content="noindex,nofollow"')) failures.push('index.html is missing noindex');
if (html.includes('src="http') || html.includes('href="http')) failures.push('index.html loads a remote resource');

const refs = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)].map((m) => m[1]);
for (const rel of new Set(refs)) {
  try {
    const info = await stat(join(root, rel));
    if (!info.isFile()) throw new Error('not a file');
  } catch {
    failures.push(`index.html references missing file: ${rel}`);
  }
}

console.log(`manifest files verified : ${checked}/${manifest.files.length}`);
console.log(`runtime asset parity    : ${assets.length}/${assets.length}`);
console.log(`index.html asset refs   : ${new Set(refs).size}`);
if (failures.length) {
  console.error('\nFAILED:');
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('\nOK — local replica is self-contained and matches the captured manifest.');
