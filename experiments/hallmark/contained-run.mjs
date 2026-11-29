import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const HALLMARK_PIN = '04977e15f3dfd6ee4b74c887dac3eb52665d6c92';
const files = {
  'sloplint.mjs': '23fb94903ae0e3b709019380443163bdc50390a246911e3423b83695e4bc8037',
  'photos.json': '1ee6836583e8048400876351c0605bc3f08515fecfe68aca3712b9e75498bc65'
};

export function runContained({ root, sourceRoot, paths, scope, donor }) {
  const directory = join(root, 'donor');
  mkdirSync(directory);
  for (const [name, digest] of Object.entries(files)) {
    const bytes = readFileSync(join(donor, 'skills/hallmark/scripts', name));
    if (createHash('sha256').update(bytes).digest('hex') !== digest) throw new Error('Pinned donor digest mismatch');
    writeFileSync(join(directory, name), bytes, { flag: 'wx', mode: 0o600 });
  }
  writeFileSync(join(sourceRoot, 'package.json'), '{}', { flag: 'wx' });
  // Permission mode is a guardrail for the reviewed donor, NOT a sandbox for malicious code.
  const child = spawnSync(process.execPath, ['--permission', '--allow-fs-read=' + root,
    join(directory, 'sloplint.mjs'), ...paths.map(p => './' + p), '--scope', scope, '--json'],
    { cwd: sourceRoot, env: {}, encoding: 'utf8', timeout: 15000, maxBuffer: 1024 * 1024 });
  if (child.error || child.stderr?.trim() || ![0, 1].includes(child.status)) throw new Error('Donor did not complete a contained scan');
  const result = JSON.parse(child.stdout);
  if (result.summary?.files !== paths.length || result.summary?.render !== 'off' || !Array.isArray(result.findings))
    throw new Error('Unexpected donor coverage or report');
  return result;
}
