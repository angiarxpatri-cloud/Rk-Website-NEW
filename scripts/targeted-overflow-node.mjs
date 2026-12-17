import {chromium} from 'playwright';
const browser = await chromium.launch({channel:'msedge', executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', headless:true});
const page = await browser.newPage({viewport:{width:320, height:844}});
await page.goto('http://127.0.0.1:3040/gallery', {waitUntil:'domcontentloaded'});
const layout = await page.evaluate(() => {
  const grid = document.querySelector('.media-grid');
  const wrap = document.querySelector('.media-stage .wrap');
  const style = grid ? getComputedStyle(grid) : null;
  return {grid: grid?.getBoundingClientRect().width, wrap: wrap?.getBoundingClientRect().width, columns: style?.gridTemplateColumns, client: document.documentElement.clientWidth};
});
console.log(layout);
const nodes = await page.evaluate(() => {
  const view = document.documentElement.clientWidth;
  return [...document.body.querySelectorAll('*')].map(el => {
    const rect = el.getBoundingClientRect();
    return {tag: el.tagName, className: String(el.className).slice(0, 80), right: Math.round(rect.right), width: Math.round(rect.width)};
  }).filter(item => item.right > view + 1).sort((a,b) => b.right - a.right).slice(0, 12);
});
console.log(JSON.stringify(nodes, null, 2));
await browser.close();
