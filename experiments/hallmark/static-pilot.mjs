/** Explicit research-only runner. Not part of the default MCP or release gate. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = dirname(fileURLToPath(import.meta.url));
const donor = process.env.HALLMARK_CHECKOUT;
const binary = process.env.IMPECCABLE_BIN;
assert.ok(donor && binary, 'Set trusted local HALLMARK_CHECKOUT and IMPECCABLE_BIN; no auto-install.');
const lint = resolve(donor, 'skills/hallmark/scripts/sloplint.mjs');
const pin = '04977e15f3dfd6ee4b74c887dac3eb52665d6c92';
function run(command, args, cwd = root) {
  const p = spawnSync(command, args, { cwd, encoding: 'utf8', timeout: 20000, maxBuffer: 2 * 1024 * 1024 });
  assert.ifError(p.error); assert.ok(Number.isInteger(p.status), 'Process did not exit normally');
  return p;
}
assert.equal(run('git', ['-C', donor, 'rev-parse', 'HEAD']).stdout.trim(), pin);
assert.equal(run('git', ['-C', donor, 'hash-object', lint]).stdout.trim(), 'a7a2cc80c5cc9404e929e53a7b5bd1d91effb092');
assert.equal(createHash('sha256').update(readFileSync(binary)).digest('hex'), '543ee2f72036ad185dc9991ac3ba86b74d91f988f3d497776a088b8b65c8a9e1');
function scan(name, scope) {
  const path = join(root, 'fixtures', name + '.html');
  const h = run(process.execPath, [lint, path, '--scope', scope, '--json']);
  assert.ok([0, 1].includes(h.status)); const hallmark = JSON.parse(h.stdout);
  assert.equal(hallmark.summary.files, 1); assert.equal(hallmark.summary.render, 'off');
  const i = run(binary, ['detect', '--no-config', '--json', path]);
  assert.ok([0, 2].includes(i.status)); const impeccable = JSON.parse(i.stdout);
  assert.ok(Array.isArray(impeccable));
  return { hallmark, impeccable };
}
const ids = result => new Set(result.hallmark.findings.map(f => f.gate));
test('Hallmark and Impeccable identify planted design smells and distinguish the repair', () => {
  const before = scan('landing-before', 'page'), after = scan('landing-after', 'page');
  for (const id of ['2a', '4', '10a', '54', '67']) {
    assert.ok(ids(before).has(id), 'initial expected gate ' + id);
    assert.ok(!ids(after).has(id), 'repaired expected gate ' + id);
  }
  for (const id of ['kicker-above-heading', 'nested-cards', 'ai-color-palette'])
    assert.ok(before.impeccable.some(f => f.antipattern === id));
  assert.ok(after.impeccable.some(f => f.antipattern === 'cream-palette'), 'independent detector flags a new aesthetic risk');
  console.log(JSON.stringify({ before: before.hallmark.summary, after: after.hallmark.summary, impeccable: [before.impeccable.length, after.impeccable.length] }));
});
test('dense dashboard is not forced into marketing page anatomy', () => {
  const result = scan('dense-dashboard', 'app');
  assert.equal(result.impeccable.length, 0);
  assert.ok(ids(result).has('20'), 'tool-specific stamp finding is advisory for existing apps');
  assert.ok(!ids(result).has('44b'), 'marketing hero check must not apply');
});
test('redesign preservation identifies planted link, field and test-hook removals', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hallmark-preservation-'));
  try {
    const path = join(dir, 'index.html');
    const original = readFileSync(join(root, 'fixtures', 'landing-before.html'), 'utf8');
    writeFileSync(path, original);
    const b = run(process.execPath, [lint, path, '--scope', 'page', '--json', '--before'], dir);
    assert.equal(b.status, 0); assert.ok(JSON.parse(b.stdout).summary.fails > 0, 'before exit 0 is not a pass');
    writeFileSync(path, original.replace('<a href="/archive">Open archive</a>', '').replace('name="q"', 'name="other"').replace(' data-testid="search-submit"', ''));
    const k = run(process.execPath, [lint, path, '--scope', 'page', '--json', '--kept'], dir);
    assert.equal(k.status, 1);
    const losses = JSON.parse(k.stdout).findings.filter(f => f.gate === 'kept' && f.grade === 'FAIL');
    for (const item of ['/archive', 'q', 'search-submit']) assert.ok(losses.some(f => f.evidence.includes(item)), 'missing loss ' + item);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
