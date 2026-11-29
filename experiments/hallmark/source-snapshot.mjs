import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, extname, isAbsolute, resolve } from 'node:path';
import { withinWorkspace } from '../../src/receipt-gate.mjs';

const supported = new Set(['.html', '.css', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const maxFile = 512 * 1024, maxTotal = 2 * 1024 * 1024;

// Trusted operator selects individual local files. No directory walking, symlink
// copying, network retrieval, arbitrary paths or caller-controlled process flags.
export function copySources(root, paths, destination) {
  if (!Array.isArray(paths) || paths.length < 1 || paths.length > 32 || new Set(paths).size !== paths.length)
    throw new Error('Select 1..32 distinct source files');
  const base = realpathSync(root);
  let total = 0;
  const staged = [];
  for (const path of paths) {
    if (typeof path !== 'string' || isAbsolute(path) || path.includes('\\') ||
        path.split('/').some(p => !p || p.startsWith('.')) ||
        !supported.has(extname(path).toLowerCase()))
      throw new Error('Unsupported source path');
    const source = withinWorkspace(path, base);
    const stat = lstatSync(source);
    if (source !== resolve(base, path) || !stat.isFile() || stat.size > maxFile)
      throw new Error('Source must be a regular non-symlink file within the size limit');
    const bytes = readFileSync(source);
    total += bytes.length;
    if (bytes.length > maxFile || total > maxTotal)
      throw new Error('Source snapshot exceeds size limit');
    const target = resolve(destination, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, bytes, { flag: 'wx', mode: 0o600 });
    staged.push({ path, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
  }
  return staged;
}
