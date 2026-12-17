import {mkdirSync, writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base = 'http://127.0.0.1:3050';
const paths = ['/', '/our-locations', '/gallery', '/product/cefazolin-for-injection-500mg', '/manufacturing', '/infrastructure', '/this-page-does-not-exist', '/product/not-a-real-product', '/blog/not-a-real-article', '/robots.txt', '/sitemap.xml', '/api/ready', '/api/health'];
const http = [];
for (const path of paths) {
  const response = await fetch(base + path, {redirect:'manual'});
  const body = await response.text();
  http.push({path, status: response.status, robots: response.headers.get('x-robots-tag'), noindex: /noindex/i.test(body.slice(0, 4000)), devPortal: body.includes('nextjs-portal'), pageReady: body.includes('data-page-ready') || body.includes('PageReady')});
}
const enquiry = await fetch(base + '/api/enquiry', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({name:'', email:'not-an-email'})});
http.push({path:'POST /api/enquiry invalid', status: enquiry.status, body: (await enquiry.text()).slice(0, 300)});
mkdirSync('docs/evidence/targeted-blocker-closure', {recursive:true});
mkdirSync('docs/screenshots/targeted-blocker-closure/production', {recursive:true});
const browser = await chromium.launch({channel:'msedge', executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless:true});
const page = await browser.newPage({viewport:{width:1440, height:900}});
const visual = [];
for (const path of ['/our-locations', '/gallery', '/infrastructure', '/']) {
  const errors = [];
  page.removeAllListeners('console');
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 240)); });
  const response = await page.goto(base + path, {waitUntil:'domcontentloaded', timeout:90000});
  await page.waitForTimeout(600);
  const facts = await page.evaluate(() => {
    const hero = document.querySelector('.pagehero-our-locations, .pagehero, .hero');
    const h1 = document.querySelector('h1');
    const cs = h1 ? getComputedStyle(h1) : null;
    const bg = hero ? getComputedStyle(hero).backgroundColor : '';
    return {
      h1: h1?.textContent?.trim().slice(0, 80) || '',
      h1Color: cs?.color || '',
      heroBackground: bg,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      devBadge: !!document.querySelector('nextjs-portal'),
      pageReady: document.documentElement.dataset.pageReady || document.body.dataset.pageReady || '',
      moduleLabel: document.body.innerText.includes('MODULE 14'),
      mediaCenter: document.body.innerText.includes('MEDIA CENTER')
    };
  });
  visual.push({path, status: response?.status() || 0, errors, ...facts});
  const name = path === '/' ? 'home' : path.slice(1).replace(/[^\w]+/g, '-');
  await page.screenshot({path:`docs/screenshots/targeted-blocker-closure/production/${name}.png`, animations:'disabled'});
}
await page.goto(base + '/our-locations', {waitUntil:'domcontentloaded'});
await page.locator('.location-plate').first().scrollIntoViewIfNeeded();
await page.screenshot({path:'docs/screenshots/targeted-blocker-closure/production/our-locations-plates.png', animations:'disabled'});
const vial = page.locator('[data-science-kind="vial"] [data-science-action="activate"]');
let vialInfo = {found: false};
if (await vial.count()) {
  await page.goto(base + '/', {waitUntil:'domcontentloaded'});
  const button = page.locator('[data-science-kind="vial"] [data-science-action="activate"]');
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.waitForTimeout(2500);
  vialInfo = await page.evaluate(() => {
    const canvas = document.querySelector('[data-science-kind="vial"] canvas');
    const gl = canvas?.getContext('webgl2') || canvas?.getContext('webgl');
    return {found: true, canvas: !!canvas, width: canvas?.width || 0, height: canvas?.height || 0, webgl: !!gl, status: document.querySelector('[data-science-kind="vial"]')?.innerText?.includes('Interactive visualization') || false};
  });
  await page.screenshot({path:'docs/screenshots/targeted-blocker-closure/production/home-vial-3d.png', animations:'disabled'});
}
await browser.close();
const report = {server: base, mode: 'next start', browser: 'headless Edge', http, visual, vial: vialInfo};
writeFileSync('docs/evidence/targeted-blocker-closure/production-smoke.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify({http: http.map(row => [row.path, row.status]), visual: visual.map(row => [row.path, row.status, row.h1Color, row.overflow, row.errors.length]), vial: vialInfo}, null, 2));
