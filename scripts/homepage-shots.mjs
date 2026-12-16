import {mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
const phase=process.argv[2]||'before';
const base='http://127.0.0.1:3040/';
const root=`docs/screenshots/homepage-transformation/${phase}`;
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const shots=[
 ['desktop',1440,900],
 ['tablet',768,1024],
 ['mobile',390,844],
];
for(const [name,width,height] of shots){
 const dir=phase==='before'?`${root}/${name}`:`${root}/${name}`;
 mkdirSync(dir,{recursive:true});
 const page=await browser.newPage({viewport:{width,height}});
 await page.goto(base,{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForTimeout(1200);
 await page.screenshot({path:`${dir}/home-full.png`,fullPage:true,animations:'disabled',timeout:60000});
 await page.screenshot({path:`${dir}/hero.png`,animations:'disabled',timeout:20000});
 for(const id of ['introduction','portfolio','capabilities','business-services','quality','corporate-film','global','published-record','partnership']){
  const el=page.locator(`#${id}`);
  if(await el.count()){
   await el.scrollIntoViewIfNeeded();
   await page.waitForTimeout(200);
   await el.screenshot({path:`${dir}/${id}.png`,animations:'disabled',timeout:20000}).catch(()=>{});
  }
 }
 await page.close();
}
await browser.close();
console.log('saved',phase);
