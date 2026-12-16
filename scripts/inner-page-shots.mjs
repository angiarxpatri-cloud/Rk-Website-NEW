import {mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
const phase=process.argv[2]||'before';
const base='http://127.0.0.1:3040';
const routes=['/about-us','/products','/manufacturing','/services','/quality-assurance','/quality-control','/certificate','/global-presence','/gallery','/blog','/contact-us','/search','/this-page-does-not-exist'];
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.goto(base+'/products',{waitUntil:'domcontentloaded',timeout:90000});
const product=await page.locator('a[href^="/product/"]').first().getAttribute('href');
const article=await page.goto(base+'/blog',{waitUntil:'domcontentloaded',timeout:90000}).then(()=>page.locator('a[href^="/blog/"]:not([href*="category"])').first().getAttribute('href'));
const paths=[...routes];
if(product)paths.push(product);
if(article&&article!=='/blog')paths.push(article);
const sizes=phase==='before'?[[1440,900,'']]:[[1440,900,'desktop'],[768,1024,'tablet'],[390,844,'mobile']];
for(const [width,height,name] of sizes){
 const dir=`docs/screenshots/inner-pages/${phase}${name?'/'+name:''}`;
 mkdirSync(dir,{recursive:true});
 await page.setViewportSize({width,height});
 for(const path of paths){
  const slug=path.replace(/^\//,'').replace(/\//g,'-')||'home';
  await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForTimeout(500);
  await page.screenshot({path:`${dir}/${slug}.png`,animations:'disabled',timeout:20000});
  console.log(name,path,page.url());
 }
}
await browser.close();
