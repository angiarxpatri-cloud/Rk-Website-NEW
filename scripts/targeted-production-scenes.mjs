import {writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base = 'http://127.0.0.1:3050';
const browser = await chromium.launch({channel:'msedge', executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless:true});
const page = await browser.newPage({viewport:{width:1280, height:800}});
await page.goto(base + '/', {waitUntil:'domcontentloaded', timeout:90000});
const scenes = [];
const count = await page.locator('[data-science-action="activate"]').count();
for (let i = 0; i < count; i++) {
  const button = page.locator('[data-science-action="activate"]').nth(i);
  const kind = await button.evaluate(el => el.closest('[data-science-kind]')?.getAttribute('data-science-kind') || '');
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.waitForTimeout(2200);
  const info = await button.evaluate(el => {
    const root = el.closest('[data-science-kind]');
    const canvas = root?.querySelector('canvas');
    return {kind: root?.getAttribute('data-science-kind') || '', canvas: !!canvas, width: canvas?.width || 0, height: canvas?.height || 0, status: root?.querySelector('.scientific-status')?.textContent || ''};
  });
  scenes.push(info);
  await page.screenshot({path:`docs/screenshots/targeted-blocker-closure/production/${kind || 'scene'}-3d.png`, animations:'disabled'});
  if ((await button.textContent())?.includes('Close')) await button.click();
  await page.waitForTimeout(300);
}
writeFileSync('docs/evidence/targeted-blocker-closure/production-scenes.json', JSON.stringify({browser:'headless Edge', server:base, scenes}, null, 2));
console.log(JSON.stringify(scenes));
await browser.close();
