import {mkdirSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base='http://127.0.0.1:3040';
const out='docs/evidence/motion-pass';
mkdirSync(out,{recursive:true});
const differ=(a,b)=>{if(!a||!b||a.length!==b.length)return true;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return true;return false;};
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];
page.on('console',msg=>{if(msg.type()==='error')errors.push({text:msg.text().slice(0,900),url:msg.location().url,line:msg.location().lineNumber});});
page.on('pageerror',error=>errors.push({text:String(error).slice(0,500)}));
const facts={};
await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
await page.waitForSelector('.hero-field canvas',{timeout:15000});
await page.waitForTimeout(600);
const canvas=page.locator('.hero-field canvas');
const first=await canvas.screenshot();
await page.waitForTimeout(600);
facts.heroFramesDiffer=differ(first,await canvas.screenshot());
facts.home=await page.evaluate(()=>{const canvas=document.querySelector('.hero-field canvas');const gl=canvas&&canvas.getContext('webgl2');const progress=document.querySelector('.progress');return {field:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field'),buffer:gl?[gl.drawingBufferWidth,gl.drawingBufferHeight]:null,lost:gl?gl.isContextLost():null,lenis:document.documentElement.classList.contains('lenis'),overflow:document.documentElement.scrollWidth-innerWidth,progress:progress&&getComputedStyle(progress).transform,route:!!document.querySelector('.route-stage')};});
await page.screenshot({path:out+'/final-hero.png'});
await page.mouse.wheel(0,1800);
await page.waitForTimeout(400);
facts.scrolled=await page.evaluate(()=>{const progress=document.querySelector('.progress');return {progress:progress&&getComputedStyle(progress).transform,overflow:document.documentElement.scrollWidth-innerWidth,lenis:document.documentElement.classList.contains('lenis')};});
await page.screenshot({path:out+'/final-vial.png'});
await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Products',exact:true}).click();
await page.waitForURL(/\/products$/,{timeout:15000});
facts.products=page.url();
await page.goto(base+'/global-presence',{waitUntil:'domcontentloaded'});
const root=page.locator('[data-science-kind="globe"]');
await root.scrollIntoViewIfNeeded();
await page.waitForTimeout(1000);
const button=root.locator('[data-science-action="activate"]');
facts.globeLabel=await button.innerText();
await button.click();
await page.waitForTimeout(1000);
facts.globeStatus=await root.locator('.scientific-status').innerText();
if(facts.globeStatus.includes('activate to explore')){await button.click();await page.waitForTimeout(1500);facts.globeStatus=await root.locator('.scientific-status').innerText();}
facts.globeCanvas=await root.locator('canvas').count();
if(facts.globeCanvas){
 await page.waitForTimeout(1200);
 const globe=root.locator('canvas');
 const before=await globe.screenshot();
 const box=await globe.boundingBox();
 if(box){await page.mouse.move(box.x+20,box.y+20);await page.mouse.down();await page.mouse.move(box.x+150,box.y+70);await page.mouse.up();await page.waitForTimeout(350);}
 facts.globeDragDiffer=differ(before,await globe.screenshot());
 facts.globeBuffer=await page.evaluate(()=>{const canvas=document.querySelector('[data-science-kind="globe"] canvas');const gl=canvas&&(canvas.getContext('webgl2')||canvas.getContext('webgl'));return gl?[gl.drawingBufferWidth,gl.drawingBufferHeight,gl.isContextLost()]:null;});
 await page.screenshot({path:out+'/final-globe.png'});
}
try{
 await page.goto(base+'/',{waitUntil:'domcontentloaded'});
await page.waitForTimeout(1200);
 await page.locator('.facility-film-poster').scrollIntoViewIfNeeded();
 await page.locator('.facility-film-poster').click();
 await page.locator('dialog.facility-film-dialog[open]').waitFor({timeout:8000});
 facts.film=await page.locator('dialog.facility-film-dialog video').getAttribute('src');
 await page.getByRole('button',{name:'Close corporate film'}).click();
}catch(error){facts.filmError=String(error).slice(0,300);}
const reduced=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const reducedPage=await reduced.newPage();
await reducedPage.goto(base+'/',{waitUntil:'domcontentloaded'});
await reducedPage.waitForTimeout(700);
facts.reduced=await reducedPage.evaluate(()=>({field:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field')||null,lenis:document.documentElement.classList.contains('lenis'),overflow:document.documentElement.scrollWidth-innerWidth}));
await reduced.close();
let mobile;
try{
 mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
 const mobilePage=await mobile.newPage();
 await mobilePage.goto(base+'/',{waitUntil:'domcontentloaded'});
await mobilePage.waitForTimeout(1200);
 await mobilePage.getByRole('button',{name:'Open menu'}).click({timeout:5000});
 await mobilePage.waitForTimeout(500);
 facts.mobile=await mobilePage.evaluate(()=>{const node=document.querySelector('#mobile-navigation');return {field:!!document.querySelector('[data-hero-field]'),open:!!node?.open,overflow:document.documentElement.scrollWidth-innerWidth};});
 await mobilePage.screenshot({path:out+'/final-mobile.png'});
}catch(error){facts.mobileError=String(error).slice(0,240);}
finally{await mobile?.close();}
await browser.close();
facts.errors=errors.slice(0,6);
writeFileSync(out+'/final.json',JSON.stringify(facts,null,2));
console.log(JSON.stringify({field:facts.home?.field,buffer:facts.home?.buffer,frames:facts.heroFramesDiffer,lenis:facts.home?.lenis,overflow:[facts.home?.overflow,facts.scrolled?.overflow,facts.reduced?.overflow,facts.mobile?.overflow],progress:[facts.home?.progress,facts.scrolled?.progress],products:facts.products,globe:facts.globeStatus,canvas:facts.globeCanvas,drag:facts.globeDragDiffer,bufferGlobe:facts.globeBuffer,film:facts.film||facts.filmError,reduced:facts.reduced,mobile:facts.mobile||facts.mobileError,errors:facts.errors?.length},null,2));
