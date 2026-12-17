import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const files = [];
async function walk(dir) {
  for (const name of (await readdir(dir)).sort()) {
    const full = join(dir, name);
    const info = await stat(full);
    if (info.isDirectory()) await walk(full);
    else {
      const data = await readFile(full);
      files.push({
        path: relative(root, full).split(sep).join('/'),
        bytes: data.length,
        sha256: createHash('sha256').update(data).digest('hex'),
      });
    }
  }
}
await walk(join(root, 'mirror'));
await walk(join(root, 'assets'));
const manifest = {
  source: 'https://midnight-melody-night-run.jaoz9657.chatgpt.site/',
  capturedAt: new Date().toISOString(),
  note: 'Evidence tree (mirror/) and local runtime tree (assets/, index.html) captured from the public static deployment. Runtime index.html only drops the Cloudflare beacon script and adds noindex/attribution meta.',
  files,
};
await writeFile(join(root, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('manifest files:', files.length);
