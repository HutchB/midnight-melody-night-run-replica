// [ARCHIVED] Rebuild the experimental from-scratch Blender Wonton model.
// The game now uses the restored recolor + baked-accessory Wonton again;
// this script writes to tools/_tmp so it can never overwrite assets/char-wonton.glb.
// Requires a local Blender 4.5.x (portable zip is fine); set BLENDER_BIN if it
// is not in PATH or at the default tools/_tmp/blender location.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const candidates = [];
if (process.env.BLENDER_BIN) candidates.push(process.env.BLENDER_BIN);
candidates.push(process.platform === 'win32' ? 'blender.exe' : 'blender', 'blender');
const localRoot = join(root, 'tools/_tmp/blender');
if (existsSync(localRoot)) {
  for (const dir of readdirSync(localRoot)) {
    if (dir.startsWith('blender-')) {
      candidates.push(join(localRoot, dir, process.platform === 'win32' ? 'blender.exe' : 'blender'));
    }
  }
}
const bin = candidates.find((c) => c === 'blender' || c === 'blender.exe' || existsSync(c));
if (!bin) {
  console.error('Blender not found. Install Blender 4.5.x or set BLENDER_BIN (see docs/WONTON_3D_MODEL.md).');
  process.exit(1);
}
const args = ['-b', '--python', join(root, 'scripts/build-new-character-blender.py'), '--', '--out', join(root, 'tools/_tmp/candidates/char-wonton-blender.glb')];
if (process.argv.includes('--render')) args.push('--render', join(root, 'screenshots/wonton-3d'));
const res = spawnSync(bin, args, { stdio: 'inherit', cwd: root });
process.exit(res.status ?? 1);
