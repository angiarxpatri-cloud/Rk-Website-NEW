from pathlib import Path
import json,sys,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module12';ev=root/'docs/evidence/module12';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[];perf={}
def check(name,passed):
 checks.append(dict(name=name,passed=bool(passed)));print(name,passed,flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
 page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 def load(pgs,sty,ix,route,w):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000)
 try:
  for w in [390,1440]:
   load(oldpages,oldcss,oldidx,'/',w);page.screenshot(path=str(out/f'before-home-{w}.png'))
  for route in ['/','/about-us','/products','/manufacturing','/services','/quality-assurance','/certificate','/contact-us']:
   slug=route.strip('/').replace('/','-') or 'home'
   for w in [320,375,390,768,1024,1440,1920,2560]:
    load(pages,css,idx,route,w)
    r=page.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,headline:!!document.querySelector('main h1'),broken:[...document.querySelectorAll('img[src]')].filter(i=>i.complete&&!i.naturalWidth).length,nav:document.querySelector('.nav').scrollWidth<=document.querySelector('.nav').clientWidth+2})''');r.update(route=route);r['passed']=r['scrollWidth']<=w and r['headline'] and not r['broken'] and r['nav'];results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440] and route in ['/','/products','/manufacturing','/quality-assurance']:page.screenshot(path=str(out/f'{slug}-{w}.png'))
  page.emulate_media(reduced_motion='no-preference');load(pages,css,idx,'/',1440)
  accent=page.locator('.route-motion-accent');check('Route accent finite and pointer transparent',accent.evaluate('e=>getComputedStyle(e).animationName==="rk12-route-accent"&&getComputedStyle(e).pointerEvents==="none"&&getComputedStyle(e).animationIterationCount==="1"'));page.wait_for_timeout(500);check('Route accent settles',accent.evaluate('e=>Number(getComputedStyle(e).opacity)===0'))
  menu=page.locator('[aria-label="Products submenu"]');menu.click();panel=page.locator('.luxury-mega:visible');check('Desktop menu CSS entrance',panel.count()==1 and panel.evaluate('e=>getComputedStyle(e).animationName==="rk12-panel"'));page.wait_for_timeout(360);page.screenshot(path=str(out/'mega-1440.png'));page.keyboard.press('Escape');check('Escape closes and restores focus',not panel.count() and page.evaluate('document.activeElement.getAttribute("aria-label")')=='Products submenu')
  btn=page.locator('.facility-copy .button').first;before=btn.bounding_box();btn.hover();page.wait_for_timeout(220);after=btn.bounding_box();check('CTA hit target stationary',all(abs(before[k]-after[k])<.5 for k in ['x','y','width','height']))
  check('Counter accessible text copy and original size',page.locator('.home-facts .motion-sr-only').count()==page.locator('.home-facts .stat').count() and page.locator('.home-facts [data-count]').first.evaluate('e=>getComputedStyle(e).fontSize===getComputedStyle(e.parentElement).fontSize'))
  page.emulate_media(reduced_motion='reduce');menu.click();check('OS reduced motion cancels menu animation',panel.evaluate('e=>getComputedStyle(e).animationName==="none"'));page.keyboard.press('Escape');check('OS reduced motion hides route accent',accent.is_hidden())
  page.emulate_media(reduced_motion='no-preference');page.evaluate("document.querySelector('.rk-public').dataset.motionMode='off'");menu.click();check('CMS off cancels CSS entrance',panel.evaluate('e=>getComputedStyle(e).animationName==="none"'));page.keyboard.press('Escape');check('CMS off hides route accent',accent.is_hidden())
  page.evaluate("document.querySelector('.rk-public').dataset.motionMode='light'");menu.click();check('CMS light shortens menu timing',panel.evaluate('e=>parseFloat(getComputedStyle(e).animationDuration)<=.24'));page.keyboard.press('Escape')
  load(pages,css,idx,'/',390);page.locator('[aria-label="Open menu"]').click();dialog=page.locator('.mobile-navigation[open]');check('Mobile dialog shorter timing',dialog.evaluate('e=>getComputedStyle(e).animationName==="rk12-panel"&&parseFloat(getComputedStyle(e).animationDuration)<=.24'));page.wait_for_timeout(260);page.screenshot(path=str(out/'mobile-menu-390.png'));page.keyboard.press('Escape');check('Mobile menu restores focus',not dialog.count() and page.evaluate('document.activeElement.getAttribute("aria-label")')=='Open menu')
  page.locator('[aria-label="Open search"]').click();d=page.locator('.luxury-search[open]');d.locator('input').fill('ceftriaxone');check('Search works during motion',d.locator('.search-result').count()>0);page.keyboard.press('Escape');check('Search restores focus',not d.count() and page.evaluate('document.activeElement.getAttribute("aria-label")')=='Open search')
  load(pages,css,idx,'/products',390);card=page.locator('.catalog-exhibition [data-product-slug]').first;check('Catalog finite CSS motion',card.evaluate('e=>getComputedStyle(e).animationName==="rk12-content"'));page.emulate_media(reduced_motion='reduce');check('Catalog reduced motion visible',card.evaluate('e=>getComputedStyle(e).animationName==="none"&&getComputedStyle(e).opacity==="1"'))
  page.emulate_media(reduced_motion='no-preference');load(pages,css,idx,'/',1440)
  perf=page.evaluate('''async()=>{let frames=[],last=performance.now(),start=last;return await new Promise(resolve=>{function tick(t){frames.push(t-last);last=t;if(t-start<1000)requestAnimationFrame(tick);else{frames=frames.slice(1).sort((a,b)=>a-b);resolve({scope:'Headless CSS fixture idle rAF sample only',ua:navigator.userAgent,samples:frames.length,medianMs:frames[Math.floor(frames.length/2)],p95Ms:frames[Math.floor(frames.length*.95)],maxMs:frames.at(-1)})}}requestAnimationFrame(tick)})}''');print('PERF',perf,flush=True)
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps(dict(layouts=results,checks=checks,pageErrors=errors,performance=perf,scope='Offline source JSX, actual CSS, preview navigation/search. No live GSAP/Lenis/CMS.'),indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
