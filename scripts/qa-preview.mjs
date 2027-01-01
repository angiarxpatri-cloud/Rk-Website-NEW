import assert from 'node:assert/strict';
import { chromium } from 'playwright';

import { readFileSync } from 'node:fs';
import { sourcePages, staticData } from '../src/seo/inventory.mjs';

const data = staticData(JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url))));
const routes = [...sourcePages(data).map(([path]) => '/' + path), '/admin/login'];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

async function checkRoutes(page) {
  const links = new Set();
  const failures = [];
  for (const path of routes) {
    const response = await page.goto(origin + path, { timeout: 90000 });
    if (!response.ok()) failures.push([path, response.status()]);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 850 });
      const overflow = await page.evaluate(() => {
        const issues = [];
        if (document.documentElement.scrollWidth > innerWidth) issues.push('document');
        for (const el of document.querySelectorAll('h1,h2,h3,p,button,a,label')) {
          if (el.clientWidth && el.scrollWidth > el.clientWidth + 4 && getComputedStyle(el).overflowX !== 'auto') {
            issues.push(el.outerHTML.slice(0, 90));
          }
        }
        return issues;
      });
      if (overflow.length) failures.push([path, width, overflow]);
    }
    for (const link of await page.evaluate(() => Array.from(document.links)
      .filter(a => a.origin === location.origin).map(a => a.pathname))) links.add(link);
  }
  for (const path of links) {
    if (routes.includes(path)) continue;
    const response = await page.request.get(origin + path);
    if (!response.ok()) failures.push([path, response.status()]);
    await response.dispose();
  }
  assert.deepEqual(failures, []);
  console.log(routes.length, 'routes checked at', widths.length, 'widths and', links.size, 'internal destinations checked.');
}

const origin = 'http://127.0.0.1:3017';
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'msedge' }));
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.setViewportSize({ width: 375, height: 812 });
  const response = await page.goto(origin, { timeout: 90000 });
  assert.equal(response.status(), 200);
  await page.waitForFunction(() => window.next);
  for (const name of ['Open menu', 'Open search']) {
    const button = page.getByRole('button', { name, exact: true }).first();
    // window.next exists before hydration, so wait until React has attached to the button.
    await page.waitForFunction(label => {
      const el = [...document.querySelectorAll('button')].find(b => b.ariaLabel === label && b.offsetParent);
      return !!el && Object.keys(el).some(k => k.startsWith('__reactProps'));
    }, name);
    await button.click();
    await page.locator('dialog[open]').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('dialog[open]').waitFor({ state: 'hidden' });
    await page.waitForFunction(label => document.activeElement.ariaLabel === label, name);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator('.hero-dots').waitFor();
  await page.waitForFunction(() => (document.querySelector('.hero-row')?.scrollLeft || 0) > 40, null, { timeout: 8000 });
  for (const name of ['Study', 'Film']) {
    const control = page.locator('.hero-dots').getByRole('button', { name });
    await control.click();
    await page.waitForFunction(label =>
      document.querySelector('.hero-dots [aria-current]')?.ariaLabel === label, name);
  }
  const sitemap = await page.request.get(origin + '/sitemap.xml');
  assert.equal(sitemap.status(), 200);
  // Indexing is normally disabled in preview, so the sitemap may be empty.
  await page.goto(origin + '/blog/leading-dry-injection-manufacturer-and-exporter');
  const share = await page.locator('a[href*="linkedin.com/sharing"]').first().getAttribute('href');
  assert.equal(new URL(share).searchParams.get('url'), page.url());
  if (process.argv.includes('--routes')) await checkRoutes(page);
  assert.deepEqual(errors, []);
  console.log('Preview navigation, reduced motion, hero controls and preview URLs passed.');
} finally {
  await browser.close();
}

