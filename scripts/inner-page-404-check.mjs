import {chromium} from 'playwright';
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.goto('http://127.0.0.1:3040/this-page-does-not-exist',{waitUntil:'domcontentloaded',timeout:90000});
await page.waitForTimeout(1500);
const info=await page.evaluate(()=>{const b=document.querySelector('.missing-page a.button.outline, .missing-page .button.outline');const s=b?getComputedStyle(b):null;return {classes:document.querySelector('main section')?.className||'none',color:s?.color||'missing',border:s?.borderTopColor||'missing'};});
console.log(JSON.stringify(info));
await browser.close();
