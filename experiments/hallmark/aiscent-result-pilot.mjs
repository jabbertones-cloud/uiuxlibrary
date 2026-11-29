// Research-only public questionnaire dogfood; no lead/email submission or allowed writes.
// Local DOM correction is NOT an applied product-source change.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { installReadOnlyRoutes } from '../../src/browser-adapter.mjs';

const origin = 'https://aiscentmcp.com';
const cases = [
  { id: 'submitted-no-reply', choices: [/^I already sent it to Apple/, /^No$/, /^Yes$/], rejection: false },
  { id: 'submitted-reply', choices: [/^I already sent it to Apple/, /^Yes$/, /^Yes$/], rejection: false },
  { id: 'explicit-rejection', choices: [/^Apple rejected it/, /^Yes, I have it$/, /^No$/], rejection: true }
];
const browser = await chromium.launch();
try {
  const results = await Promise.all(cases.map(async scenario => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', acceptDownloads: false });
    let writes = 0, blocked = 0;
    context.on('requestfinished', r => { if (!['GET','HEAD'].includes(r.method())) writes++; });
    try {
      await installReadOnlyRoutes(context, new Set([origin]), () => blocked++);
      const page = await context.newPage();
      await page.goto(origin + '/launch-check', { waitUntil: 'domcontentloaded' });
      for (const pattern of scenario.choices) {
        const choice = page.locator('.check-choice').filter({ hasText: pattern });
        assert.equal(await choice.count(), 1, 'Expected exactly one choice');
        await choice.click();
      }
      await page.getByRole('button', { name: /show me my next move/i }).click();
      const result = page.locator('.check-result');
      await result.waitFor();
      await result.locator('.post-check-route[data-variant]').waitFor();
      const guide = result.locator('a[href="/apple-rejected-my-app"]');
      const snapshot = () => result.evaluate(root => ({
        heading: root.querySelector('h1').innerText,
        advice: root.querySelector('.result-columns').innerText,
        disclaimer: root.querySelector('.intent-fine').innerText,
        links: [...root.querySelectorAll('a[href]')].map(a => [a.innerText, a.getAttribute('href')]),
        emailForm: root.querySelector('form')?.outerHTML ?? null
      }));
      const before = await snapshot();
      const beforeCount = await guide.count();
      if (!scenario.rejection && beforeCount === 1) await guide.evaluate(node => node.remove());
      const after = await snapshot();
      const afterCount = await guide.count();
      assert.equal(afterCount, scenario.rejection ? 1 : 0);
      for (const key of ['heading','advice','disclaimer','emailForm']) assert.deepEqual(after[key], before[key]);
      assert.deepEqual(after.links, scenario.rejection ? before.links : before.links.filter(([,href]) => href !== '/apple-rejected-my-app'));
      assert.equal(writes, 0);
      return { scenario: scenario.id, observedGuideCount: beforeCount, localCandidateGuideCount: afterCount, protectedContent: true, writes, blocked };
    } finally { await context.close(); }
  }));
  console.log(JSON.stringify({ scope: 'live read-only observation plus local DOM-only comparison', results }, null, 2));
} finally { await browser.close(); }
