import {mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
const base='http://127.0.0.1:3040';
const shots=[
 ['/','quality','#quality'],
 ['/quality-assurance','quality-assurance','img[src*="quality-assurance-field"]'],
 ['/quality-control','quality-control','img[src*="quality-control-bench"]'],
 ['/certificate','certificate','main'],
 ['/contact-us','contact-us','img[src*="contact-scientific-field"]']
];
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage();
for(const [width,folder] of [[1440,'desktop'],[390,'mobile']]){
 mkdirSync(`docs/screenshots/image-transformation/after/${folder}`,{recursive:true});
 await page.setViewportSize({width,height:width===390?844:900});
 for(const [path,name,sel] of shots){
  const res=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForTimeout(800);
  const info=await page.evaluate((selector)=>{
   const img=document.querySelector(selector.startsWith('img')?selector:'img');
   return {status:document.querySelector(selector)?true:false,src:img?.currentSrc||img?.src||'',w:img?.naturalWidth||0,alt:img?.alt||'',caption:document.querySelector('figcaption')?.textContent||''};
  },sel);
  if(sel.startsWith('#')||sel==='main'){
   const target=page.locator(sel).first();
   await target.scrollIntoViewIfNeeded();
   await page.waitForTimeout(400);
  }
  await page.screenshot({path:`docs/screenshots/image-transformation/after/${folder}/${name}.png`,animations:'disabled',timeout:20000});
  console.log(folder,path,res?.status(),info.w,info.src.slice(0,80));
 }
}
await browser.close();
