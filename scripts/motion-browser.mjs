import {mkdirSync,writeFileSync} from 'node:fs';
import {chromium,firefox,webkit} from 'playwright';

const base='http://127.0.0.1:3040';
const out='docs/evidence/motion-pass';
mkdirSync(out,{recursive:true});
const engines=[['chrome',chromium,{channel:'chrome'}],['edge',chromium,{channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'}],['firefox',firefox,{channel:'firefox'}],['webkit',webkit,{}]];

function differ(a,b){if(!a||!b||a.length!==b.length)return true;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return true;return false;}

async function shot(page,name){await page.screenshot({path:`${out}/${name}.png`});}

async function probe(page){
 return page.evaluate(()=>{
  const canvas=document.querySelector('.hero-field canvas');
  const gl=canvas&&(canvas.getContext('webgl2')||canvas.getContext('webgl'));
  const progress=document.querySelector('.progress');
  const rail=document.querySelector('.manufacture-rail > span');
  return {
   field:document.querySelector('[data-hero-field]')?.getAttribute('data-hero-field')||null,
   canvas:!!canvas,
   lost:gl?gl.isContextLost():null,
   buffer:gl?[gl.drawingBufferWidth,gl.drawingBufferHeight]:null,
   routeStage:!!document.querySelector('.route-stage'),
   curtain:!!document.querySelector('.route-curtain'),
   lenis:document.documentElement.classList.contains('lenis'),
   progress:progress?getComputedStyle(progress).transform:null,
   rail:rail?getComputedStyle(rail).transform:null,
   overflow:document.documentElement.scrollWidth-innerWidth,
   h1:document.querySelector('h1')?.textContent?.trim().slice(0,80)||'',
   reduced:matchMedia('(prefers-reduced-motion: reduce)').matches
  };
 });
}

async function exercise(name,browser){
 const result={engine:name,errors:[],steps:{}};
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 page.on('pageerror',error=>result.errors.push(String(error).slice(0,500)));
 page.on('console',msg=>{if(msg.type()==='error'){const text=msg.text();result.errors.push(text.slice(0,500));if(text.includes('hydrated')&&!result.steps.hydration)result.steps.hydration={text:text.slice(0,1800),url:msg.location().url,line:msg.location().lineNumber};}});
 await page.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForSelector('.hero-field canvas, [data-hero-field]',{timeout:15000}).catch(()=>null);
 await page.waitForTimeout(800);
 try{result.steps.home=await probe(page);}catch{await page.waitForTimeout(1000);result.steps.home=await probe(page);}
 result.steps.devIssue=await page.evaluate(()=>{const host=document.querySelector('nextjs-portal');const text=host?.shadowRoot?.textContent||'';return text.replace(/\s+/g,' ').slice(0,240);}).catch(error=>String(error).slice(0,160));
 const canvas=page.locator('.hero-field canvas');
 if(await canvas.count()){
  const first=await canvas.screenshot();
  await page.waitForTimeout(700);
  const second=await canvas.screenshot();
  result.steps.heroFramesDiffer=differ(first,second);
  const pause=page.getByRole('button',{name:'Pause study'});
  if(await pause.count()){await pause.click();await page.waitForTimeout(200);const pausedA=await canvas.screenshot();await page.waitForTimeout(500);const pausedB=await canvas.screenshot();result.steps.pausedFramesDiffer=differ(pausedA,pausedB);}
  const box=await canvas.boundingBox();
  if(box){await page.mouse.move(box.x+box.width*.3,box.y+box.height*.35);await page.mouse.move(box.x+box.width*.72,box.y+box.height*.6);await page.waitForTimeout(250);}
  result.steps.afterPointer=await probe(page);
 }
 await shot(page,`${name}-home`);
 await page.mouse.wheel(0,1400);
 await page.waitForTimeout(500);
 result.steps.afterScroll=await probe(page);
 await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Products',exact:true}).click();
 await page.waitForURL(/\/products$/,{timeout:20000,waitUntil:'domcontentloaded'});
 await page.waitForTimeout(250);
 result.steps.products={url:page.url(),...(await probe(page))};
 await shot(page,`${name}-products`);
 await page.goBack({waitUntil:'domcontentloaded'});
 result.steps.back=page.url();
 await page.goForward({waitUntil:'domcontentloaded'});
 result.steps.forward=page.url();
 await page.goto(base+'/manufacturing',{waitUntil:'domcontentloaded'});
 result.steps.direct={url:page.url(),...(await probe(page))};
 await page.goto(base+'/',{waitUntil:'domcontentloaded'});
 await page.evaluate(()=>{const go=href=>document.querySelector(`nav a[href="${href}"]`)?.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));go('/products');go('/about-us');});
 await page.waitForTimeout(1000);
 result.steps.rapid={url:page.url(),h1:(await probe(page)).h1};
 await page.goto(base+'/global-presence',{waitUntil:'domcontentloaded'});
 const globeRoot=page.locator('[data-science-kind="globe"]');
 await globeRoot.scrollIntoViewIfNeeded();
 const activate=globeRoot.locator('[data-science-action="activate"]');
 result.steps.globeBefore=await activate.count()?await activate.innerText():'missing';
 result.steps.globeEnabled=await activate.count()?await activate.isEnabled():false;
 await page.waitForTimeout(600);
 if(result.steps.globeEnabled){
  await activate.click();
  await page.waitForTimeout(700);
  let status=await globeRoot.locator('.scientific-status').innerText();
  if(status.includes('activate to explore')){await activate.click();await page.waitForTimeout(800);status=await globeRoot.locator('.scientific-status').innerText();}
  result.steps.globeStatus=status;
  const attached=await page.waitForSelector('[data-science-kind="globe"] canvas',{state:'attached',timeout:20000}).then(()=>true).catch(()=>false);
  result.steps.globeAttached=attached;
  await page.waitForTimeout(1500);
  result.steps.globeStatus=await globeRoot.locator('.scientific-status').innerText();
  const globe=page.locator('[data-science-kind="globe"] canvas');
  result.steps.globeCanvas=await globe.count();
  if(await globe.count()){
   const box=await globe.boundingBox();
   const before=await globe.screenshot({timeout:5000}).catch(()=>null);
   if(box){await page.mouse.move(box.x+30,box.y+30);await page.mouse.down();await page.mouse.move(box.x+160,box.y+80);await page.mouse.up();await page.waitForTimeout(400);}
   const after=await globe.screenshot({timeout:5000}).catch(()=>null);
   result.steps.globeDragDiffer=!!before&&!!after&&differ(before,after);
   result.steps.globeBuffer=await page.evaluate(()=>{const canvas=document.querySelector('[data-science-kind="globe"] canvas');const gl=canvas&&(canvas.getContext('webgl2')||canvas.getContext('webgl'));return gl&&!gl.isContextLost()?[gl.drawingBufferWidth,gl.drawingBufferHeight]:null;});
   await shot(page,`${name}-globe`);
  }
 }
 try{
 await page.goto(base+'/',{waitUntil:'domcontentloaded'});
 result.steps.beforeFilm=page.url();
 await page.locator('.facility-film-poster').scrollIntoViewIfNeeded();
 await page.locator('.facility-film-poster').click();
 await page.locator('dialog.facility-film-dialog[open]').waitFor({timeout:10000});
 result.steps.filmSrc=await page.locator('dialog.facility-film-dialog video').getAttribute('src');
 await page.getByRole('button',{name:'Close corporate film'}).click();
 result.steps.filmClosed=await page.locator('dialog.facility-film-dialog').evaluate(node=>!node.hasAttribute('open'));
 }catch(error){result.steps.filmError=String(error).slice(0,240);}
 const heap=await page.evaluate(()=>performance.memory?performance.memory.usedJSHeapSize:null);
 for(const href of ['/products','/about-us','/manufacturing','/contact-us','/'])await page.goto(base+href,{waitUntil:'domcontentloaded'});
 result.steps.heapBefore=heap;
 result.steps.heapAfter=await page.evaluate(()=>performance.memory?performance.memory.usedJSHeapSize:null);
 await page.close();
 return result;
}

const report={base,started:new Date().toISOString(),engines:[]};
for(const [name,launcher,options] of engines){
 if(process.env.MOTION_ONLY&&process.env.MOTION_ONLY!==name)continue;
 let browser;
 try{browser=await launcher.launch({headless:true,...options});}
 catch(error){report.engines.push({engine:name,launch:false,error:String(error).slice(0,400)});continue;}
 try{
  const desktop=await exercise(name,browser);
  const reduced=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const reducedPage=await reduced.newPage();
  const reducedErrors=[];
  reducedPage.on('pageerror',error=>reducedErrors.push(String(error).slice(0,200)));
  await reducedPage.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
  await reducedPage.waitForTimeout(800);
  const reducedFacts=await probe(reducedPage);
  await reducedPage.screenshot({path:`${out}/${name}-reduced.png`});
  await reduced.close();
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  const mobilePage=await mobile.newPage();
  await mobilePage.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
  await mobilePage.waitForTimeout(600);
  const menu=mobilePage.getByRole('button',{name:'Open menu'});
  await menu.click();
  await mobilePage.locator('#mobile-navigation').waitFor({timeout:8000});
  const mobileFacts={...(await probe(mobilePage)),menuOpen:await mobilePage.locator('#mobile-navigation').evaluate(node=>node.hasAttribute('open'))};
  await mobilePage.screenshot({path:`${out}/${name}-mobile-menu.png`});
  await mobile.close();
  const blocked=await browser.newContext({viewport:{width:1440,height:900}});
  const blockedPage=await blocked.newPage();
  await blockedPage.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){if(String(type).includes('webgl'))return null;return original.call(this,type,...args);};});
  await blockedPage.goto(base+'/',{waitUntil:'domcontentloaded',timeout:90000});
  await blockedPage.waitForTimeout(1000);
  const fallback=await probe(blockedPage);
  await blockedPage.screenshot({path:`${out}/${name}-webgl-fallback.png`});
  await blocked.close();
  report.engines.push({launch:true,...desktop,reduced:{...reducedFacts,errors:reducedErrors},mobile:mobileFacts,fallback});
 }catch(error){report.engines.push({engine:name,launch:true,crashed:String(error).slice(0,800)});}
 finally{await browser.close();}
}
report.finished=new Date().toISOString();
writeFileSync(out+'/results.json',JSON.stringify(report,null,2));
const summary=report.engines.map(item=>({engine:item.engine||item.steps&&'ran',launch:item.launch,crashed:item.crashed||null,field:item.steps?.home?.field,heroFramesDiffer:item.steps?.heroFramesDiffer,globe:item.steps?.globeCanvas,errors:(item.errors||[]).length}));
console.log(JSON.stringify(summary,null,2));
if(report.engines.some(item=>item.crashed||item.launch===false||(item.errors||[]).length))process.exitCode=1;
