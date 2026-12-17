// Builds the v2 runtime entry from the untouched golden bundle.
// The only core-side change is a single appended bridge that publishes the
// already-created singleton handles and a few classes to the mod layer.
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const SOURCE = join(ROOT, 'mirror/assets/index-Dee0T0XJ.js');
export const OUTPUT = join(ROOT, 'assets/index-Dee0T0XJ.v2.js');
export const BRIDGE_MARKER = '/* MM-V2-BRIDGE:start */';

export const BRIDGE = [
  '',
  BRIDGE_MARKER,
  'globalThis.__MM = Object.freeze({',
  '  version: 2,',
  '  run: Te, profile: Po, view: K0, sound: L0, ui: wo, display: xs,',
  '  Rig: Cr, GLTFLoader: Ka, HeroScale: Xi,',
  '  clamp: U, lerp: z, damp: K, smooth: w,',
  '});',
  '/* MM-V2-BRIDGE:end */',
  '',
].join('\n');

export async function buildRuntimeBuffer() {
  const base = await readFile(SOURCE);
  const text = base.toString('utf8');
  if (!text.includes('const N3=document.getElementById("ui")') || !text.trimEnd().endsWith(';')) {
    throw new Error('Unexpected golden bundle shape; refusing to build bridge.');
  }
  if (text.includes(BRIDGE_MARKER)) {
    throw new Error('Golden bundle already contains a bridge; source must stay untouched.');
  }
  return Buffer.concat([base, Buffer.from(BRIDGE, 'utf8')]);
}

export async function checkRuntime() {
  let current;
  try {
    current = await readFile(OUTPUT);
  } catch {
    return { ok: false, reason: 'missing build output' };
  }
  const expected = await buildRuntimeBuffer();
  const sha = createHash('sha256').update(expected).digest('hex');
  const actual = createHash('sha256').update(current).digest('hex');
  return { ok: sha === actual, expectedSha: sha, actualSha: actual, bytes: expected.length };
}

async function main() {
  const check = process.argv.includes('--check');
  if (check) {
    const result = await checkRuntime();
    if (!result.ok) {
      console.error('Runtime build is stale:', result.reason || `${result.actualSha} != ${result.expectedSha}`);
      process.exit(1);
    }
    console.log(`runtime bridge OK: assets/index-Dee0T0XJ.v2.js (${result.bytes} bytes, sha256 ${result.expectedSha.slice(0, 12)}…)`);
    return;
  }
  const buffer = await buildRuntimeBuffer();
  await writeFile(OUTPUT, buffer);
  console.log(`built ${OUTPUT.replace(ROOT, '.')} (${buffer.length} bytes)`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main();
}
