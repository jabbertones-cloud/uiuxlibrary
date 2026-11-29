import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { observeActionTrial } from './action-trial.mjs';

test('trial distinguishes visible, disabled, covered and below-fold controls without submitting', async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ viewport: { width: 320, height: 568 } });
    const target = { role: 'button', name: 'Sign in' };
    const base = '<form><button>Sign in</button></form>';
    await p.setContent(base);
    await p.evaluate(() => {
      window.clicks = 0; window.submits = 0;
      document.addEventListener('click', () => window.clicks++);
      document.addEventListener('submit', e => { e.preventDefault(); window.submits++; });
    });
    assert.equal((await observeActionTrial(p, target)).trial, 'ACTIONABLE');
    assert.deepEqual(await p.evaluate(() => [window.clicks, window.submits]), [0, 0]);
    await p.setContent('<button disabled>Sign in</button>');
    assert.equal((await observeActionTrial(p, target)).trial, 'NOT_ACTIONABLE');
    await p.setContent(base + '<div style="position:fixed;inset:0;z-index:100;background:#fff"></div>');
    assert.equal((await observeActionTrial(p, target)).trial, 'NOT_ACTIONABLE');
    await p.setContent('<main style="padding-top:650px">' + base + '</main>');
    assert.equal((await observeActionTrial(p, target)).trial, 'NOT_RUN');
    await p.setContent('<main style="height:1400px">' + base + '</main>');
    await p.evaluate(() => window.scrollTo(0, 4));
    assert.equal((await observeActionTrial(p, target)).trial, 'HOLD');
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.setContent(base + base);
    assert.equal((await observeActionTrial(p, target)).trial, 'NOT_RUN');
  } finally { await b.close(); }
});
