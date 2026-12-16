import {mkdirSync, writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const phase=process.argv[2]||'before';
const base='http://127.0.0.1:3040';
const routes=['/','/about-us','/products','/product/cefazolin-for-injection-500mg','/manufacturing','/services','/quality-assurance','/quality-control','/certificate','/global-presence','/gallery','/blog','/blog/leading-dry-injection-manufacturer-and-exporter','/contact-us','/search','/infrastructure','/our-locations','/pharma-exports-from-india','/this-page-does-not-exist','/admin/login'];
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const root=`docs/screenshots/final/${phase}`;
mkdirSync(`${root}/desktop`,{recursive:true});
mkdirSync('docs/evidence/final-verification',{recursive:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const rows=[];
for(const path of routes){
 const errors=[];
 const onError=msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,240));};
 page.on('console',onError);
 const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForTimeout(900);
 const info=await page.evaluate(()=>{
  const doc=document.documentElement;
  const broken=[...document.images].filter(img=>img.complete&&img.naturalWidth===0).map(img=>img.currentSrc||img.src).slice(0,8);
  const h1=document.querySelector('h1');
  return {
   title:document.title,
   overflow:doc.scrollWidth-doc.clientWidth,
   h1:h1?h1.textContent.trim().slice(0,80):'',
   h1Size:h1?Math.round(parseFloat(getComputedStyle(h1).fontSize)):0,
   canvases:document.querySelectorAll('canvas').length,
   broken,
   main:!!document.querySelector('#main')
  };
 });
 const name=path==='/'?'home':path.slice(1).replace(/[^\w]+/g,'-');
 await page.screenshot({path:`${root}/desktop/${name}.png`,animations:'disabled'});
 page.off('console',onError);
 rows.push({path,status:response?.status()??0,errors:errors.slice(0,4),...info});
 console.log(path,response?.status(),info.overflow,info.canvases,info.broken.length,errors.length);
}
const home=await browser.newPage({viewport:{width:1440,height:900}});
await home.goto(base+'/',{waitUntil:'domcontentloaded'});
await home.waitForTimeout(700);
for(const id of ['scientific-visualization','introduction','portfolio','capabilities','quality','global','partnership']){
 const el=home.locator('#'+id);
 if(await el.count()){
  await el.scrollIntoViewIfNeeded();
  await home.waitForTimeout(700);
  await home.screenshot({path:`${root}/desktop/home-${id}.png`,animations:'disabled'});
 }
}
for(const [width,folder] of [[390,'mobile'],[768,'tablet']]){
 mkdirSync(`${root}/${folder}`,{recursive:true});
 const p=await browser.newPage({viewport:{width,height:width<500?844:1024}});
 for(const path of ['/','/products','/contact-us','/manufacturing']){
  await p.goto(base+path,{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(700);
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  const name=path==='/'?'home':path.slice(1);
  await p.screenshot({path:`${root}/${folder}/${name}.png`,animations:'disabled'});
  rows.push({path,width,overflow,shot:folder});
  console.log(folder,path,overflow);
 }
 await p.close();
}
writeFileSync(`docs/evidence/final-verification/${phase}-routes.json`,JSON.stringify({mode:'next-dev',browser:'headless Edge',checkpoint:'fa8a4e1',rows},null,2));
await browser.close();
