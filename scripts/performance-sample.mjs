import {mkdirSync, writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const phase=process.argv[2]||'before';
const base='http://127.0.0.1:3040';
const paths=['/','/products','/contact-us','/about-us'];
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const rows=[];
for(const path of paths){
 await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForTimeout(1200);
 const info=await page.evaluate(()=>{
  const nav=performance.getEntriesByType('navigation')[0];
  const resources=performance.getEntriesByType('resource');
  const sum=(type)=>resources.filter(r=>r.initiatorType===type).reduce((n,r)=>n+(r.transferSize||0),0);
  const paints=performance.getEntriesByType('paint').map(p=>({name:p.name,start:Math.round(p.startTime)}));
  return {
   path:location.pathname,
   ttfb:nav?Math.round(nav.responseStart):null,
   dcl:nav?Math.round(nav.domContentLoadedEventEnd):null,
   load:nav?Math.round(nav.loadEventEnd):null,
   paints,
   scripts:resources.filter(r=>r.initiatorType==='script').length,
   scriptBytes:sum('script'),
   cssBytes:sum('link')+sum('css'),
   imgBytes:sum('img'),
   video:resources.filter(r=>/\.mp4/.test(r.name)).map(r=>({name:r.name.split('/').pop(),bytes:r.transferSize})),
   canvases:document.querySelectorAll('canvas').length,
   heap:performance.memory?performance.memory.usedJSHeapSize:null
  };
 });
 rows.push(info);
 console.log(path,info.ttfb,info.scriptBytes,info.imgBytes,info.canvases,info.video.length);
}
mkdirSync(`docs/evidence/performance/${phase}`,{recursive:true});
mkdirSync(`docs/screenshots/performance/${phase}`,{recursive:true});
await page.goto(base+'/',{waitUntil:'domcontentloaded'});
await page.waitForTimeout(600);
await page.screenshot({path:`docs/screenshots/performance/${phase}/home.png`,animations:'disabled'});
writeFileSync(`docs/evidence/performance/${phase}/dev-sample.json`,JSON.stringify({mode:'next-dev',browser:'headless Edge',viewport:'1440x900',note:'Development server. Not a production build and not Lighthouse.',rows},null,2));
await browser.close();
