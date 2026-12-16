import {chromium} from 'playwright';
const browser=await chromium.launch({channel:'msedge',executablePath:'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.goto('http://127.0.0.1:3040/blog/leading-dry-injection-manufacturer-and-exporter',{waitUntil:'domcontentloaded',timeout:90000});
await page.waitForTimeout(1500);
const info=await page.evaluate(()=>{const bar=document.querySelector('.read-progress');return {desktop:matchMedia('(min-width:1051px) and (pointer:fine) and (prefers-reduced-motion: no-preference)').matches,mode:document.querySelector('.rk-public')?.getAttribute('data-motion-mode'),reading:!!document.querySelector('.editorial-reading'),hidden:bar?bar.hidden:null,scale:bar?getComputedStyle(bar).transform:'none'};});
console.log(JSON.stringify(info));
await browser.close();
