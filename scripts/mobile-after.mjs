import {mkdirSync, writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base='http://127.0.0.1:3040';
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage();
const shots=[[390,800,'mobile'],[768,1024,'tablet'],[1440,900,'desktop']];
const paths=[['/','home'],['/products','products'],['/contact-us','contact']];
for(const [width,height,folder] of shots){
 mkdirSync(`docs/screenshots/mobile-transformation/after/${folder}`,{recursive:true});
 await page.setViewportSize({width,height});
 for(const [path,name] of paths){
  await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForTimeout(400);
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  await page.screenshot({path:`docs/screenshots/mobile-transformation/after/${folder}/${name}.png`,animations:'disabled'});
  console.log(folder,name,'overflow',overflow);
 }
}
await page.setViewportSize({width:390,height:800});
await page.goto(base+'/',{waitUntil:'domcontentloaded'});
await page.getByRole('button',{name:'Open menu'}).click();
await page.waitForTimeout(200);
const focused=await page.evaluate(()=>document.activeElement?.getAttribute('aria-label')||document.activeElement?.tagName);
await page.keyboard.press('Escape');
await page.waitForTimeout(250);
const open=await page.evaluate(()=>!!document.querySelector('dialog.mobile-navigation[open]'));
await page.setViewportSize({width:844,height:390});
await page.goto(base+'/',{waitUntil:'domcontentloaded'});
await page.waitForTimeout(300);
const hero=await page.evaluate(()=>getComputedStyle(document.querySelector('.facility-hero')).minHeight);
const field=await page.evaluate(()=>getComputedStyle(document.querySelector('.form input, input')||document.body).fontSize);
writeFileSync('docs/evidence/mobile-after.json',JSON.stringify({focused,openAfterEscape:open,landscapeHeroMin:hero,sampleField:field},null,2));
console.log(JSON.stringify({focused,openAfterEscape:open,landscapeHeroMin:hero}));
await browser.close();
