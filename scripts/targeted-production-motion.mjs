import {chromium} from 'playwright';
const base = 'http://127.0.0.1:3050';
const browser = await chromium.launch({channel:'msedge', executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless:true});
const page = await browser.newPage({viewport:{width:1440, height:900}});
const failed = [];
page.on('response', res => { if (res.status() >= 400) failed.push(res.status() + ' ' + res.url()); });
await page.goto(base + '/our-locations', {waitUntil:'networkidle', timeout:90000});
const ready = await page.evaluate(() => document.documentElement.hasAttribute('data-page-ready'));
console.log('locations ready', ready);
console.log('locations failed', failed);
failed.length = 0;
await page.goto(base + '/', {waitUntil:'networkidle', timeout:90000});
const home = await page.evaluate(() => ({
  ready: document.documentElement.hasAttribute('data-page-ready'),
  buttons: [...document.querySelectorAll('[data-science-action="activate"]')].map(el => el.textContent.trim()),
  kinds: [...document.querySelectorAll('[data-science-kind]')].map(el => el.getAttribute('data-science-kind'))
}));
console.log('home', JSON.stringify(home));
const button = page.locator('[data-science-action="activate"]').first();
if (await button.count()) {
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.waitForTimeout(3000);
  const info = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    return {canvas: !!canvas, width: canvas?.width || 0, height: canvas?.height || 0, status: document.querySelector('.scientific-status')?.textContent || ''};
  });
  console.log('scene', JSON.stringify(info));
}
await browser.close();
