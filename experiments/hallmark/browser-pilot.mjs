/** Explicit loopback-only research test. Uses Interface Lab's actual adapters. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { auditPage } from '../../src/browser-adapter.mjs';
import { testStagingFlow } from '../../src/flow-adapter.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const names = ['landing-before', 'landing-after', 'dense-dashboard'];
const fixtures = new Map(names.map(name => ['/' + name, readFileSync(join(root, 'fixtures', name + '.html'))]));
const steps = [
  { action: 'fill', label: 'Merchant', value: 'Acme' },
  { action: 'click', role: 'button', name: 'Search receipts' },
  { action: 'assertText', text: 'Acme receipt found' }
];
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
function verifyScreenshot(screenshot) {
  assert.equal(hash(readFileSync(resolve(process.cwd(), screenshot.path))), screenshot.sha256);
}
test('existing 17-viewport audit and staging task remain authoritative', { timeout: 200000 }, async () => {
  const evidenceDir = mkdtempSync(join(tmpdir(), 'interface-hallmark-evidence-'));
  let broken = false;
  const server = createServer((req, res) => {
    const u = new URL(req.url, 'http://localhost');
    res.setHeader('content-type', 'text/html; charset=utf-8');
    if (req.method !== 'GET') { res.writeHead(405); return res.end('Not allowed'); }
    if (fixtures.has(u.pathname)) return res.end(fixtures.get(u.pathname));
    if (u.pathname === '/search') {
      return res.end(u.searchParams.get('q') === 'Acme' && !broken
        ? '<main><h1>Acme receipt found</h1></main>' : '<main><h1>No receipt returned</h1></main>');
    }
    res.writeHead(404); res.end('Not found');
  });
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const origin = 'http://127.0.0.1:' + server.address().port;
    const opts = { allowedOrigins: new Set([origin]), evidenceDir };
    for (const name of names) {
      const report = await auditPage(origin + '/' + name, opts);
      assert.equal(report.status, 'PASS_AUTOMATED_ONLY');
      assert.equal(report.results.length, 17);
      for (const viewport of report.results) {
        assert.equal(viewport.automatedStatus, 'PASS_AUTOMATED_ONLY');
        verifyScreenshot(viewport.screenshot);
      }
      console.log(JSON.stringify({ fixture: name, status: report.status, viewports: report.results.length }));
    }
    for (const name of ['landing-before', 'landing-after', 'broken-backend']) {
      broken = name === 'broken-backend';
      const result = await testStagingFlow(origin + '/' + (broken ? 'landing-after' : name), steps, { ...opts, testMode: true });
      assert.equal(result.status, broken ? 'FAIL' : 'PASS_SCRIPTED_ONLY');
      assert.deepEqual(result.steps.map(step => step.result), broken ? ['PASS','PASS','FAIL'] : ['PASS','PASS','PASS']);
      assert.equal(result.blockedRequests, 0);
      verifyScreenshot(result.screenshot);
      console.log(JSON.stringify({ fixture: name, flow: result.status, steps: result.steps.map(step => step.result) }));
    }
  } finally {
    await new Promise(done => server.close(done));
    rmSync(evidenceDir, { recursive: true, force: true });
  }
});
