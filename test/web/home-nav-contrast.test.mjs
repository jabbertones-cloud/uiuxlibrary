import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { SITE_CSS } from '../../ezseller-site-candidate-20261117.ts';

const sizes = [375, 768, 1024, 1440];

function fixture() {
  const labels = ['Product', 'Pricing', 'Agencies', 'Account', 'Connect', 'Learn', 'Support', 'About'];
  const links = labels.map((name, i) => `<li><a href="/${name.toLowerCase()}"${i === 0 ? ' aria-current="page"' : ''}>${name}</a></li>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EzSeller header regression</title><style>${SITE_CSS}</style></head><body data-page="home"><header class="nav"><div class="nav-inner"><a href="/" class="nav-brand">EzSeller</a><ul class="nav-links">${links}</ul><div class="nav-cta"><a class="btn btn-ghost" href="/login">Customer login</a><a class="btn btn-primary" href="/connect">Create Free workspace</a></div></div></header><main><h1>Run your Amazon business through AI.</h1></main></body></html>`;
}

test('real homepage stylesheet has sufficient header text contrast at narrow and desktop widths', async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of sizes) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      try {
        const page = await context.newPage();
        await page.setContent(fixture(), { waitUntil: 'domcontentloaded' });
        const analysis = await new AxeBuilder({ page }).include('.nav')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        const contrastErrors = analysis.violations.filter(v => v.id === 'color-contrast');
        assert.deepEqual(contrastErrors.map(v => v.nodes.map(n => n.target)), [],
          `Dark homepage header has unreadable text at ${width}px`);
        if (width >= 768) {
          const active = page.locator('.nav-links a[aria-current="page"]');
          const regular = page.locator('.nav-links a').nth(1);
          assert.equal(await active.evaluate(el => getComputedStyle(el).color), 'rgb(244, 174, 118)');
          assert.equal(await regular.evaluate(el => getComputedStyle(el).color), 'rgb(185, 201, 217)');
          await page.keyboard.press('Tab');
          await regular.focus();
          await page.waitForTimeout(220);
          assert.equal(await regular.evaluate(el => getComputedStyle(el).color), 'rgb(53, 183, 255)');
        }
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
});
