import {mkdirSync, writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base='http://127.0.0.1:3040';
const paths=['/','/products','/about-us','/manufacturing','/contact-us','/search','/quality-assurance','/gallery','/product/cefazolin-for-injection-500mg'];
const widths=[320,390,768,1024,1440];
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage();
const rows=[];
mkdirSync('docs/screenshots/mobile-transformation/before',{recursive:true});
for(const width of widths){
 await page.setViewportSize({width,height:width<600?800:900});
 for(const path of paths){
  await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForTimeout(400);
  const info=await page.evaluate(()=>{
   const overflow=document.documentElement.scrollWidth-document.documentElement.clientWidth;
   const h1=document.querySelector('h1');
   const small=[...document.querySelectorAll('a.button,button')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&(r.height<40||r.width<40);}).slice(0,6).map(el=>({t:(el.innerText||el.getAttribute('aria-label')||'').slice(0,40),h:Math.round(el.getBoundingClientRect().height),w:Math.round(el.getBoundingClientRect().width)}));
   const inputs=[...document.querySelectorAll('input,select,textarea')].slice(0,4).map(el=>Math.round(parseFloat(getComputedStyle(el).fontSize)));
   return {overflow,h1:h1?Math.round(parseFloat(getComputedStyle(h1).fontSize)):0,small,inputs,canvas:document.querySelectorAll('canvas').length};
  });
  rows.push({width,path,...info});
  if((width===390||width===768)&&['/','/products','/contact-us'].includes(path)){
   await page.screenshot({path:`docs/screenshots/mobile-transformation/before/${width}-${path.replace(/\//g,'')||'home'}.png`,animations:'disabled'});
  }
 }
}
await page.setViewportSize({width:390,height:800});
await page.goto(base+'/',{waitUntil:'domcontentloaded'});
await page.waitForTimeout(500);
await page.getByRole('button',{name:'Open menu'}).click();
await page.waitForTimeout(300);
const menu=await page.evaluate(()=>({open:!!document.querySelector('dialog.mobile-navigation[open]'),overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,locked:getComputedStyle(document.body).overflow}));
await page.screenshot({path:'docs/screenshots/mobile-transformation/before/390-menu.png',animations:'disabled'});
await page.keyboard.press('Escape');
await page.waitForTimeout(200);
const closed=await page.evaluate(()=>!!document.querySelector('dialog.mobile-navigation[open]'));
writeFileSync('docs/evidence/mobile-before.json',JSON.stringify({rows,menu,closed},null,2));
console.log(JSON.stringify({issues:rows.filter(r=>r.overflow>1||r.small.length),menu,closed},null,2));
await browser.close();
