import {mkdirSync,writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const base='http://127.0.0.1:3040';
const out='docs/evidence/effects-pass';
mkdirSync(out,{recursive:true});
const differ=(a,b)=>{if(!a||!b||a.length!==b.length)return true;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return true;return false;};
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];
page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,700));});
page.on('pageerror',error=>errors.push(String(error).slice(0,500)));
const facts={};
try{
 await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForSelector('.hero-field canvas',{timeout:20000});
 await page.waitForTimeout(800);
 const canvas=page.locator('.hero-field canvas');
 const first=await canvas.screenshot();
 await page.waitForTimeout(500);
 facts.heroFramesDiffer=differ(first,await canvas.screenshot());
 facts.hero=await page.evaluate(()=>{const canvas=document.querySelector('.hero-field canvas');return {field:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field'),programs:canvas?.dataset.shaderPrograms||'',cameraZ:canvas?.dataset.cameraZ||'',tier:document.querySelector('.rk-public')?.dataset.fxTier||'',lenis:document.documentElement.classList.contains('lenis')};});
 facts.framesPerSecond=await page.evaluate(()=>new Promise(resolve=>{let frames=0;const start=performance.now();const tick=now=>{frames+=1;if(now-start<1000)requestAnimationFrame(tick);else resolve(frames);};requestAnimationFrame(tick);}));
 const box=await canvas.boundingBox();
 if(box){
  await page.mouse.move(box.x+12,box.y+box.height/2);
  await page.waitForTimeout(180);
  const left=await canvas.getAttribute('data-pointer-x');
  await page.mouse.move(box.x+box.width-12,box.y+box.height/2);
  await page.waitForTimeout(180);
  facts.pointer=[left,await canvas.getAttribute('data-pointer-x')];
 }
 facts.cursor=await page.locator('.interaction-cursor-label').innerText().catch(()=>'');
 const beforeZ=facts.hero.cameraZ;
 await page.evaluate(()=>{const hero=document.getElementById('facility-hero');window.scrollTo(0,(hero?.offsetTop||0)+280);});
 await page.waitForTimeout(500);
 facts.afterScroll=await page.evaluate(()=>{const canvas=document.querySelector('.hero-field canvas');const rail=document.querySelector('.manufacture-rail > span');return {cameraZ:canvas?.dataset.cameraZ||'',y:window.scrollY,rail:rail?getComputedStyle(rail).transform:'',field:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field')};});
 facts.cameraMoved=beforeZ!==facts.afterScroll.cameraZ;
 await page.screenshot({path:out+'/effects-hero.png',animations:'disabled',timeout:15000});
 await page.locator('.process-flow').scrollIntoViewIfNeeded();
 await page.waitForTimeout(1200);
 facts.manufacturing=await page.evaluate(()=>{const rail=document.querySelector('.manufacture-rail > span');return {flow:document.querySelectorAll('.process-flow a').length,note:document.querySelector('.process-flow p')?.textContent||'',rail:rail?getComputedStyle(rail).transform:'',fluid:document.querySelector('[data-fluid]')?.getAttribute('data-fluid')||'',fluidCanvas:!!document.querySelector('.fluid-canvas'),hero:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field')||''};});
 await page.screenshot({path:out+'/effects-manufacturing.png',animations:'disabled',timeout:15000});
 const card=page.locator('.product-card').first();
 await card.scrollIntoViewIfNeeded();
 await page.waitForTimeout(300);
 const cardBox=await card.boundingBox();
 if(cardBox){await page.mouse.move(cardBox.x+30,cardBox.y+30);await page.waitForTimeout(200);}
 facts.productCursor=await page.locator('.interaction-cursor-label').innerText().catch(()=>'');
 facts.rail=await page.evaluate(()=>{const el=document.querySelector('.product-rail');if(!el)return null;el.scrollLeft=200;const bar=document.querySelector('.rail-progress');return {left:el.scrollLeft,now:bar?.getAttribute('aria-valuenow')||''};});
 const molecule=page.locator('.molecular-section');
 await molecule.scrollIntoViewIfNeeded();
 await page.waitForTimeout(900);
 const activate=molecule.locator('[data-science-action="activate"]');
 facts.moleculeLabel=await activate.innerText();
 await activate.click();
 await page.waitForTimeout(1200);
 facts.moleculeStatus=await molecule.locator('.scientific-status').innerText();
 if(String(facts.moleculeStatus).includes('activate to explore')){await activate.click();await page.waitForTimeout(1500);facts.moleculeStatus=await molecule.locator('.scientific-status').innerText();}
 facts.moleculeCanvas=await molecule.locator('canvas').count();
 const heap=()=>page.evaluate(()=>performance.memory?performance.memory.usedJSHeapSize:null);
 facts.heapBefore=await heap();
 for(const path of ['/products','/about-us','/manufacturing','/']){
  await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForTimeout(400);
 }
 facts.heapAfter=await heap();
 facts.returned=page.url();
}catch(error){facts.failure=String(error).slice(0,800);}
try{
 const reduced=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 const quiet=await reduced.newPage();
 await quiet.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
 await quiet.waitForTimeout(900);
 facts.reduced=await quiet.evaluate(()=>({field:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field')||null,canvas:!!document.querySelector('.hero-field canvas'),fluid:document.querySelector('[data-fluid]')?.getAttribute('data-fluid')||null,tier:document.querySelector('.rk-public')?.dataset.fxTier||'',cursor:getComputedStyle(document.querySelector('.interaction-cursor')).display}));
 await reduced.close();
}catch(error){facts.reducedError=String(error).slice(0,400);}
try{
 const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
 const phone=await mobile.newPage();
 await phone.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
 await phone.waitForTimeout(800);
 facts.mobile=await phone.evaluate(()=>({field:!!document.querySelector('.hero-field canvas'),flow:document.querySelectorAll('.process-flow a').length,overflow:document.documentElement.scrollWidth-innerWidth,tier:document.querySelector('.rk-public')?.dataset.fxTier||''}));
 await phone.screenshot({path:out+'/effects-mobile.png',animations:'disabled',timeout:15000});
 await mobile.close();
}catch(error){facts.mobileError=String(error).slice(0,400);}
try{
 const blocked=await browser.newContext();
 const plain=await blocked.newPage();
 await plain.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(String(type).includes('webgl'))return null;return original.call(this,type,...args);};});
 await plain.setViewportSize({width:1440,height:900});
 await plain.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
 await plain.waitForTimeout(1000);
 facts.blocked=await plain.evaluate(()=>({field:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field')||null,canvas:!!document.querySelector('.hero-field canvas'),mark:!!document.querySelector('.hero-field-fallback')}));
 await blocked.close();
}catch(error){facts.blockedError=String(error).slice(0,400);}
facts.errors=errors.slice(0,8);
writeFileSync(out+'/effects.json',JSON.stringify(facts,null,2));
console.log(JSON.stringify(facts,null,2));
await browser.close();
