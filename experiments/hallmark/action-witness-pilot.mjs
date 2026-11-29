import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { observeFirstAction } from './action-witness.mjs';

test('Playwright visibility is not a first-viewport witness', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
    await page.setContent('<main style="padding-top:600px"><a href="#start">Request an account</a></main>');
    const action = page.getByRole('link', { name: 'Request an account', exact: true });
    assert.equal(await action.isVisible(), true);
    assert.equal((await observeFirstAction(page, { name: 'Request an account' })).status, 'BELOW_OR_OUTSIDE_VIEWPORT');
    await page.setContent('<main><a href="#start">Request an account</a></main>');
    assert.equal((await observeFirstAction(page, { name: 'Request an account' })).status, 'IN_FIRST_VIEWPORT');
    await page.setContent('<a href="#start">Request an account</a><a href="#start">Request an account</a>');
    assert.equal((await observeFirstAction(page, { name: 'Request an account' })).status, 'HOLD');
  } finally { await browser.close(); }
});
