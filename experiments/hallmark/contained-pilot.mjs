import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { scanLocal } from './scan-local.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const donor = process.env.HALLMARK_CHECKOUT;
assert.ok(donor, 'Explicit trusted Hallmark checkout required');
const html = href => '<!doctype html><html lang="en"><head><title>Receipt</title>' +
  (href ? '<link rel="stylesheet" href="' + href + '">' : '') +
  '</head><body><main><h1>Receipt archive</h1></main></body></html>';
const css = 'body{background:linear-gradient(90deg,#7c3aed,#2563eb)}';
function withFiles(fn) {
  const workspace = mkdtempSync(join(tmpdir(), 'hallmark-input-'));
  const outside = mkdtempSync(join(tmpdir(), 'hallmark-outside-'));
  try {
    writeFileSync(join(workspace, 'page.html'), html('style.css'));
    writeFileSync(join(workspace, 'style.css'), css);
    writeFileSync(join(outside, 'private.css'), css);
    const scan = (paths, extra = {}) => scanLocal({ workspace, paths, scope: 'page', donor, ...extra });
    return fn({ workspace, outside, scan });
  } finally {
    rmSync(workspace, { recursive: true, force: true });
    rmSync(outside, { recursive: true, force: true });
  }
}
const hold = result => assert.equal(result.status, 'HOLD');
test('known fixture matches uncontained donor counts; never approves', () => {
  const report = scanLocal({ workspace: root, paths: ['fixtures/landing-before.html'], scope: 'page', donor });
  assert.equal(report.status, 'REVIEW_REQUIRED');
  assert.equal(report.coverage, 'SELECTED_STATIC_FILES_ONLY');
  assert.equal(report.summary.fails, 16);
  const bytes = readFileSync(join(root, 'fixtures/landing-before.html'));
  assert.deepEqual(report.inputs, [{ path: 'fixtures/landing-before.html', bytes: bytes.length,
    sha256: createHash('sha256').update(bytes).digest('hex') }]);
  assert.equal(report.summary.render, 'off');
  assert.ok(report.notVerified.includes('complete_dependency_graph'));
});
test('selected local stylesheet is actually scanned', () => withFiles(({ scan }) => {
  const report = scan(['page.html', 'style.css']);
  assert.equal(report.status, 'REVIEW_REQUIRED');
  assert.equal(report.summary.files, 2);
  assert.ok(report.findings.some(f => f.gate === '2a' && f.file.endsWith('style.css')));
}));
test('absolute external CSS reference fails closed without exposing path', () => withFiles(({ workspace, outside, scan }) => {
  writeFileSync(join(workspace, 'page.html'), html(join(outside, 'private.css')));
  const result = scan(['page.html']); hold(result);
  assert.ok(!JSON.stringify(result).includes(outside));
}));
test('outside relative CSS references fail closed', () => withFiles(({ workspace, scan }) => {
  writeFileSync(join(workspace, 'page.html'), html('../../../private.css'));
  hold(scan(['page.html']));
}));
test('input symlinks and symlinked parents denied even inside root', () => withFiles(({ workspace, outside, scan }) => {
  symlinkSync(join(workspace, 'style.css'), join(workspace, 'alias.css'));
  symlinkSync(outside, join(workspace, 'outside'));
  hold(scan(['alias.css'])); hold(scan(['outside/private.css']));
}));
test('explicit path, type, duplicate, directory and scope validation', () => withFiles(({ workspace, outside, scan }) => {
  mkdirSync(join(workspace, 'directory.css'));
  writeFileSync(join(workspace, 'config.json'), '{}');
  for (const paths of [[], ['page.html', 'page.html'], ['missing.html'], ['directory.css'],
    ['config.json'], ['../private.css'], [join(outside, 'private.css')], ['https://example.com/style.css']])
    hold(scan(paths));
  hold(scan(['page.html'], { scope: 'arbitrary' }));
}));
test('file count, per-file and aggregate limits', () => withFiles(({ workspace, scan }) => {
  writeFileSync(join(workspace, 'large.css'), Buffer.alloc(512 * 1024 + 1, 32));
  hold(scan(['large.css']));
  hold(scan(Array.from({ length: 33 }, (_, i) => i + '.css')));
  const paths = Array.from({ length: 5 }, (_, i) => 'large-' + i + '.css');
  for (const name of paths) writeFileSync(join(workspace, name), Buffer.alloc(512 * 1024, 32));
  hold(scan(paths));
}));
test('tampered donor and absent donor rejected', () => withFiles(({ workspace, scan }) => {
  const altered = join(workspace, 'altered');
  const scripts = join(altered, 'skills/hallmark/scripts');
  mkdirSync(scripts, { recursive: true });
  cpSync(resolve(donor, 'skills/hallmark/scripts/sloplint.mjs'), join(scripts, 'sloplint.mjs'));
  cpSync(resolve(donor, 'skills/hallmark/scripts/photos.json'), join(scripts, 'photos.json'));
  writeFileSync(join(scripts, 'sloplint.mjs'), readFileSync(join(scripts, 'sloplint.mjs'), 'utf8') + '\n// modified');
  hold(scan(['page.html'], { donor: altered }));
  hold(scan(['page.html'], { donor: undefined }));
}));
test('missing CSS selection is expressly partial, not a complete page audit', () => withFiles(({ scan }) => {
  const result = scan(['page.html']);
  assert.equal(result.status, 'REVIEW_REQUIRED');
  assert.ok(result.notVerified.includes('complete_dependency_graph'));
}));

test('CLI works through an absolute symlinked entry path', () => withFiles(({ workspace }) => {
  const link = join(workspace, 'scanner.mjs');
  symlinkSync(join(root, 'scan-local.mjs'), link);
  const p = spawnSync(process.execPath, [link, 'page', 'fixtures/landing-before.html'],
    { cwd: root, encoding: 'utf8', env: { HALLMARK_CHECKOUT: donor } });
  assert.equal(p.status, 0);
  assert.equal(JSON.parse(p.stdout).status, 'REVIEW_REQUIRED');
}));
