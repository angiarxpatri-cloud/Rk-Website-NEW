import {mkdirSync, writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base = 'http://127.0.0.1:3040';
const shot = 'docs/screenshots/targeted-blocker-closure';
const evidence = 'docs/evidence/targeted-blocker-closure';
mkdirSync(shot, {recursive: true});
mkdirSync(evidence, {recursive: true});
const routes = [
  '/our-locations',
  '/gallery',
  '/product/cefazolin-for-injection-500mg',
  '/manufacturing',
  '/infrastructure',
  '/quality-assurance',
  '/quality-control',
  '/certificate',
  '/global-presence',
  '/pharma-exports-from-india',
  '/this-page-does-not-exist',
  '/product/not-a-real-product',
  '/blog/not-a-real-article',
  '/products',
  '/about-us',
  '/services'
];
const browser = await chromium.launch({channel: 'msedge', executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless: true});
const page = await browser.newPage({viewport: {width: 1440, height: 900}});
const rows = [];
for (const path of routes) {
  const errors = [];
  const onError = msg => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 240)); };
  page.on('console', onError);
  const response = await page.goto(base + path, {waitUntil: 'domcontentloaded', timeout: 90000});
  await page.waitForTimeout(700);
  const info = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const hero = document.querySelector('.pagehero-our-locations, .industrial-hero, .quality-hero, .global-hero, .media-hero');
    const style = h1 ? getComputedStyle(h1) : null;
    const field = hero ? getComputedStyle(hero) : null;
    return {
      title: document.title,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: h1 ? h1.innerText.replace(/\s+/g, ' ').trim().slice(0, 90) : '',
      h1Color: style ? style.color : '',
      heroBackground: field ? field.backgroundColor : '',
      moduleLabel: document.body.innerText.includes('MODULE 14'),
      mediaCenter: document.body.innerText.includes('MEDIA CENTER'),
      canvases: document.querySelectorAll('canvas').length,
      broken: [...document.images].filter(img => img.complete && img.naturalWidth === 0).length
    };
  });
  const name = path.replace(/^\//, '').replace(/[^\w]+/g, '-') || 'home';
  await page.screenshot({path: `${shot}/${name}.png`, animations: 'disabled'});
  page.off('console', onError);
  rows.push({path, status: response?.status() ?? 0, errors: errors.slice(0, 3), ...info});
  console.log(path, response?.status(), info.h1Color, info.overflow, info.moduleLabel);
}
await page.goto(base + '/gallery', {waitUntil: 'domcontentloaded'});
await page.getByRole('button', {name: /Play Inside RK Life Care/}).click();
const dialogOpen = await page.locator('dialog[open]').count();
await page.keyboard.press('Escape');
await page.waitForTimeout(200);
const dialogAfter = await page.locator('dialog[open]').count();
await page.screenshot({path: `${shot}/gallery-after-escape.png`, animations: 'disabled'});
await page.goto(base + '/', {waitUntil: 'domcontentloaded'});
await page.locator('#scientific-visualization').scrollIntoViewIfNeeded();
const activate = page.locator('#scientific-visualization [data-science-action="activate"]');
await activate.click();
await page.waitForTimeout(2500);
const vial = await page.evaluate(() => {
  const root = document.querySelector('#scientific-visualization');
  const canvas = root?.querySelector('canvas');
  return {canvas: !!canvas, width: canvas?.width || 0, height: canvas?.height || 0, status: root?.querySelector('.scientific-status')?.textContent || ''};
});
await page.screenshot({path: `${shot}/home-vial-3d.png`, animations: 'disabled'});
const summary = {browser: 'headless Edge', base, dialogOpen, dialogAfter, vial, rows};
writeFileSync(`${evidence}/browser-check.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify({dialogOpen, dialogAfter, vial}, null, 2));
await browser.close();
