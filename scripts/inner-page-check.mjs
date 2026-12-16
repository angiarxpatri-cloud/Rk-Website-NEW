import {chromium} from 'playwright';
const missing=await fetch('http://127.0.0.1:3040/this-page-does-not-exist');
console.log('status',missing.status);
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage();
const paths=['/about-us','/products','/manufacturing','/services','/quality-assurance','/quality-control','/certificate','/global-presence','/gallery','/blog','/contact-us','/search','/product/cefazolin-for-injection-500mg','/blog/leading-dry-injection-manufacturer-and-exporter','/this-page-does-not-exist'];
for(const width of [1440,390]){
 await page.setViewportSize({width,height:900});
 for(const path of paths){
  const res=await page.goto('http://127.0.0.1:3040'+path,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForTimeout(300);
  const info=await page.evaluate(()=>{const h1=document.querySelector('h1');const bar=document.querySelector('.read-progress');return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,h1:h1?getComputedStyle(h1).fontSize:'none',mark:!!document.querySelector('.missing-mark'),bar:bar?String(bar.hidden):'missing'};});
  console.log(width,path,res?.status(),'overflow',info.overflow,'h1',info.h1,info.mark?'mark':'',info.bar);
 }
}
await browser.close();
