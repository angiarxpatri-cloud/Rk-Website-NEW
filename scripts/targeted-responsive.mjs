import {mkdirSync, writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const widths = [320, 360, 375, 412, 430];
const routes = ['/gallery'];
const browser = await chromium.launch({channel:'msedge', executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless:true});
const page = await browser.newPage();
const failures = [];
mkdirSync('docs/screenshots/targeted-blocker-closure/widths', {recursive:true});
for (const width of widths) {
  await page.setViewportSize({width, height: width < 768 ? 844 : 900});
  for (const path of routes) {
    await page.goto('http://127.0.0.1:3040'+path, {waitUntil:'domcontentloaded', timeout:90000});
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 1) failures.push({width, path, overflow});
    if ((width === 320 || width === 768 || width === 1920) && ['/our-locations','/gallery','/pharma-exports-from-india'].includes(path)) {
      const name = path.replace(/^\//,'').replace(/[^\w]+/g,'-');
      await page.screenshot({path:`docs/screenshots/targeted-blocker-closure/widths/${width}-${name}.png`, animations:'disabled'});
    }
  }
  console.log(width, 'done', failures.length);
}
writeFileSync('docs/evidence/targeted-blocker-closure/responsive-gallery-recheck.json', JSON.stringify({browser:'headless Edge emulation, not a physical device', widths, routes, failures}, null, 2));
console.log('failures', failures.length);
await browser.close();
