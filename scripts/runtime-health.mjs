import {writeFileSync,mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
const base='http://127.0.0.1:3040';
const routes=['/','/about-us','/products','/product/cefazolin-for-injection-500mg','/manufacturing','/services','/quality-assurance','/quality-control','/certificate','/global-presence','/gallery','/blog','/blog/leading-dry-injection-manufacturer-and-exporter','/contact-us','/search','/infrastructure','/our-locations','/pharma-exports-from-india','/this-page-does-not-exist','/admin/login'];
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const rows=[];
for(const path of routes){
 const errors=[];
 const onError=msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,300));};
 const onPage=err=>errors.push(String(err).slice(0,300));
 page.on('console',onError);
 page.on('pageerror',onPage);
 let status=0;
 try{
  const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
  status=response?.status()??0;
  await page.waitForTimeout(1200);
 }catch(e){errors.push(String(e).slice(0,300));}
 const info=await page.evaluate(()=>{
  const broken=[...document.images].filter(img=>img.complete&&img.naturalWidth===0&&!img.src.startsWith('data:')).map(img=>img.currentSrc||img.src).slice(0,6);
  const h1=document.querySelector('h1');
  return {title:document.title,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,h1:h1?h1.textContent.replace(/\s+/g,' ').trim().slice(0,90):'',canvases:document.querySelectorAll('canvas').length,broken,main:!!document.querySelector('#main,form')};
 }).catch(e=>({eval:String(e)}));
 page.off('console',onError);
 page.off('pageerror',onPage);
 rows.push({path,status,...info,errors:[...new Set(errors)].slice(0,5)});
 console.log(JSON.stringify({path,status,h1:info.h1,overflow:info.overflow,canvases:info.canvases,broken:info.broken?.length,errors:errors.length}));
}
mkdirSync('docs/evidence',{recursive:true});
writeFileSync('docs/evidence/runtime-health.json',JSON.stringify(rows,null,2));
await browser.close();
