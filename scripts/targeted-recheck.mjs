import {chromium} from 'playwright';
const browser = await chromium.launch({channel:'msedge', executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless:true});
const page = await browser.newPage({viewport:{width:1440,height:900}});
for (const path of ['/our-locations']) {
  const errors = [];
  const failed = [];
  page.on('console', msg => { if (msg.type()==='error') errors.push(msg.text().slice(0,500)); });
  page.on('requestfailed', req => failed.push(req.url()));
  page.on('response', res => { if (res.status()>=400) failed.push(res.status()+' '+res.url()); });
  const response = await page.goto('http://127.0.0.1:3040'+path, {waitUntil:'networkidle', timeout:90000});
  await page.waitForTimeout(800);
  const badge = await page.locator('text=Issue').count();
  console.log('\n'+path, response.status(), 'issues', badge);
  console.log('errors', JSON.stringify(errors, null, 2));
  console.log('failed', failed);
  page.removeAllListeners();
}
await page.goto('http://127.0.0.1:3040/our-locations', {waitUntil:'domcontentloaded'});
await page.locator('.location-plate').first().scrollIntoViewIfNeeded();
await page.screenshot({path:'docs/screenshots/targeted-blocker-closure/our-locations-plates.png', animations:'disabled'});
await page.goto('http://127.0.0.1:3040/global-presence', {waitUntil:'domcontentloaded'});
const globe = page.locator('[data-science-kind="globe"] [data-science-action="activate"]');
if (await globe.count()) {
  await globe.scrollIntoViewIfNeeded();
  await globe.click();
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => {
    const canvas = document.querySelector('[data-science-kind="globe"] canvas');
    return {canvas: !!canvas, w: canvas?.width||0, h: canvas?.height||0};
  });
  console.log('globe', info);
  await page.screenshot({path:'docs/screenshots/targeted-blocker-closure/global-globe-3d.png', animations:'disabled'});
}
await browser.close();
