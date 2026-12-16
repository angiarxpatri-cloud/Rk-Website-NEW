"""Offline source markup; not the live Next.js runtime."""
from pathlib import Path
import json,sys,shutil,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module06';ev=root/'docs/evidence/module06';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[]
def check(name,passed,**details):checks.append(dict(name=name,passed=bool(passed),**details));print(name,bool(passed),flush=True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
  page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
  def load(pgs,sty,ix,route,w):
   page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000);page.evaluate("Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(i=>i.decode().catch(()=>{})))")
  for w in [390,1440]:
   load(oldpages,oldcss,oldidx,'/about-us',w);page.screenshot(path=str(out/f'before-{w}.png'),full_page=True,timeout=15000)
  for route in ['/about-us','/infrastructure','/our-locations']:
   for w in [375,390,768,1024,1440,1920]:
    load(pages,css,idx,route,w)
    r=page.evaluate('''()=>{const m=document.querySelector('main'),shown=e=>e.getClientRects().length>0;return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:m.querySelectorAll('h1').length,brokenImages:[...m.querySelectorAll('img[src]')].filter(e=>shown(e)&&!e.naturalWidth).map(e=>e.alt),overflow:[...m.querySelectorAll('h1,h2,h3')].filter(e=>shown(e)&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent)}}''')
    r.update(route=route);r['passed']=r['scrollWidth']<=w and r['h1']==1 and not r['brokenImages'] and not r['overflow'];results.append(r);print(route,w,r['passed'],flush=True)
    if route=='/about-us':page.screenshot(path=str(out/f'after-{w}.png'),full_page=True,timeout=15000)
    if route=='/about-us' and w in [390,1440]:
     for sel,name in [('.about-hero','hero'),('.about-purpose','purpose'),('.about-values','values'),('.about-science','science'),('.about-film','film')]:page.locator(sel).screenshot(path=str(out/f'{name}-{w}.png'),timeout=10000)
  load(pages,css,idx,'/about-us',390)
  summaries=page.locator('.about-value-list summary');check('Four values available',summaries.count()==4)
  item=summaries.nth(1);item.focus();page.keyboard.press('Enter');check('Keyboard expands value',item.locator('..').get_attribute('open') is not None);page.keyboard.press('Enter');check('Keyboard collapses value',item.locator('..').get_attribute('open') is None)
  page.locator('.about-film-panel summary').click();check('Native film disclosure opens',page.locator('.about-film-panel').get_attribute('open') is not None);check('Native film controls, no autoplay or poster',page.locator('.about-film-panel video').evaluate('(v)=>v.controls&&!v.autoplay&&!v.hasAttribute("poster")&&v.getAttribute("preload")==="none"'))
  hrefs=page.locator('main a[href]').evaluate_all('(els)=>els.map(a=>a.getAttribute("href"))');missing=sorted(set(h.split('?')[0].split('#')[0] for h in hrefs if h.startswith('/') and h.split('?')[0].split('#')[0] not in pages));check('All internal destination routes present in snapshot inventory',not missing,missing=missing)
  check('No missing local fragment target',page.locator('#about-film').count()==1);check('Text alternative instead of borrowed 3D image',page.locator('.about-scene-fallback').count()==1 and page.locator('.about-science img').count()==0)
  b.close()
finally:
 (ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline source fixture, native disclosure; no live React, MongoDB, GSAP or WebGL execution'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
