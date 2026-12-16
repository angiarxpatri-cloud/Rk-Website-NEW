import {chromium} from 'playwright';
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
for(const path of ['/','/gallery','/blog','/our-locations']){
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 const logs=[];
 page.on('console',msg=>logs.push(msg.type()+': '+msg.text()));
 await page.goto('http://127.0.0.1:3040'+path,{waitUntil:'domcontentloaded',timeout:90000});
 await page.waitForTimeout(1200);
 console.log('\n== '+path+' ==');
 for(const line of logs)console.log(line.slice(0,1800));
 await page.close();
}
await browser.close();
