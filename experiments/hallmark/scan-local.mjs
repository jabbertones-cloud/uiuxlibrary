/** Explicit local experiment; not an MCP tool or release gate. */
import { mkdtempSync, mkdirSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { copySources } from './source-snapshot.mjs';
import { HALLMARK_PIN, runContained } from './contained-run.mjs';

export function scanLocal({ workspace, paths, scope, donor }) {
  if (!['page', 'component', 'app'].includes(scope) || !donor)
    return { status: 'HOLD', reason: 'Explicit scope and trusted pinned donor checkout required' };
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'interface-hallmark-scan-')));
  try {
    const sourceRoot = join(root, 'source');
    mkdirSync(sourceRoot);
    const inputs = copySources(workspace, paths, sourceRoot);
    const staged = inputs.map(input => input.path);
    const result = runContained({ root, sourceRoot, paths: staged, scope, donor });
    return { status: 'REVIEW_REQUIRED', source: HALLMARK_PIN, scope, paths: staged, inputs,
      coverage: 'SELECTED_STATIC_FILES_ONLY', ...result,
      notVerified: ['complete_dependency_graph', 'rendered_design', 'accessibility', 'customer_task', 'release'] };
  } catch {
    // Never return raw child stderr, external filesystem paths or stack traces.
    return { status: 'HOLD', reason: 'Input, donor integrity, or contained scan rejected' };
  } finally { rmSync(root, { recursive: true, force: true }); }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , scope, ...paths] = process.argv;
  const result = scanLocal({ workspace: process.cwd(), paths, scope, donor: process.env.HALLMARK_CHECKOUT });
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.status === 'HOLD' ? 2 : 0;
}
