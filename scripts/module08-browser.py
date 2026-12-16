"""Chromium offline source fixtures, not hydrated Next.js or live MongoDB."""
from pathlib import Path
import json,sys,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module08';ev=root/'docs/evidence/module08';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[]
def check(name,passed,**extra):checks.append(dict(name=name,passed=bool(passed),**extra));print(name,bool(passed),flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
 page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 def load(pgs,sty,ix,route,w):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000);page.evaluate("Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(i=>i.decode().catch(()=>{})))");page.evaluate('window.scrollTo(0,0)')
 routes=['/manufacturing','/infrastructure']+['/'+x[1] for x in json.loads((root/'content/site.json').read_text())['manufacturing']]
 try:
  for route in routes[:2]:
   for w in [390,1440]:
    load(oldpages,oldcss,oldidx,route,w);page.screenshot(path=str(out/f'before-{route[1:]}-{w}.png'),timeout=15000)
  for route in routes:
   for w in ([375,390,768,1024,1440,1920,2560] if route in routes[:2] else [390,1440]):
    load(pages,css,idx,route,w)
    r=page.evaluate('''()=>{const m=document.querySelector('main'),shown=e=>e.getClientRects().length>0;return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:m.querySelectorAll('h1').length,brokenImages:[...m.querySelectorAll('img[src]')].filter(e=>shown(e)&&!e.naturalWidth).map(e=>e.alt),overflow:[...m.querySelectorAll('h1,h2,h3')].filter(e=>shown(e)&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent)}}''');r.update(route=route);r['passed']=r['scrollWidth']<=w and r['h1']==1 and not r['brokenImages'] and not r['overflow'];results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440]:
     page.screenshot(path=str(out/f'after-{route[1:]}-{w}.png'),timeout=15000)
     if route in routes[:2]:
      for sel,name in [('.industrial-overview','overview'),('.industrial-science','science'),('.industrial-film','film'),('.industrial-partner','partner'),('.industrial-capabilities','chapters'),('.industrial-gallery','gallery')]:
       loc=page.locator(sel)
       if loc.count():loc.screenshot(path=str(out/f'{route[1:]}-{name}-{w}.png'),timeout=15000)
  for route in routes:
   load(pages,css,idx,route,390)
   hrefs=page.locator('main a[href]').evaluate_all('(els)=>els.map(a=>a.getAttribute("href"))');missing=sorted(set(h.split('?')[0].split('#')[0] for h in hrefs if h.startswith('/') and h.split('?')[0].split('#')[0] not in pages));anchors=page.evaluate('''()=>[...document.querySelectorAll('main a[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).map(a=>a.getAttribute('href'))''')
   check(route+' all routes and anchors present',not missing and not anchors,missing=missing,anchors=anchors)
   check(route+' no borrowed content images',page.locator('.industrial-story img').count()==0)
  load(pages,css,idx,'/manufacturing',390)
  chapter=page.locator('.industrial-journey nav a').first;chapter.click();check('Chapter anchor navigation',page.evaluate("location.hash.startsWith('#chapter-')"));check('Readable film link on dark panel',page.locator('.industrial-index .editorial-link').evaluate("e=>getComputedStyle(e).color==='rgb(213, 237, 187)'"))
  page.locator('.industrial-film summary').click();check('Native film disclosure opens',page.locator('.industrial-film details').get_attribute('open') is not None);check('Film controls no autoplay or poster',page.locator('.industrial-film video').evaluate('(v)=>v.controls&&!v.autoplay&&!v.hasAttribute("poster")&&v.getAttribute("preload")==="none"'))
  page.locator('.industrial-film summary').click();check('Native film disclosure closes',page.locator('.industrial-film details').get_attribute('open') is None)
  load(pages,css,idx,'/infrastructure',390);check('No unauthorized facility photos',page.locator('.industrial-evidence-empty').count()==1 and page.locator('.industrial-gallery img').count()==0);check('Text 3D fallback',page.locator('.industrial-science .about-scene-fallback').count()==1)
  load(pages,css,idx,'/contact-us',390);check('Published capability choices',page.locator('select').filter(has=page.locator('option',has_text='Dry injection manufacturing')).count()==1)
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline source fixtures and native interactions; no React hydration, GSAP, WebGL or MongoDB'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
