import {chromium} from 'playwright';
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
for(const [path,name] of [['/quality-assurance','quality-assurance-art'],['/quality-control','quality-control-art'],['/certificate','certificate-check']]){
 await page.goto('http://127.0.0.1:3040'+path,{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForTimeout(600);
 const img=page.locator('.quality-concept img');
 const count=await img.count();
 if(count){await img.scrollIntoViewIfNeeded();await page.waitForTimeout(700);}
 const info=await page.evaluate(()=>{const el=document.querySelector('.quality-concept img');return {count:document.querySelectorAll('.quality-concept img').length,src:el?.currentSrc||'',w:el?.naturalWidth||0};});
 await page.screenshot({path:`docs/screenshots/image-transformation/after/desktop/${name}.png`,animations:'disabled'});
 console.log(path,JSON.stringify(info));
}
await browser.close();
