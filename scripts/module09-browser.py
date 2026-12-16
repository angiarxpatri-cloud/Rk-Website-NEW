from pathlib import Path
import json,sys,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module09';ev=root/'docs/evidence/module09';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[]
def check(name,passed,**extra):checks.append(dict(name=name,passed=bool(passed),**extra));print(name,bool(passed),flush=True)
routes=['/services']+['/'+s[1] for s in json.loads((root/'content/site.json').read_text())['services']]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
 page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 def load(pgs,sty,ix,route,w):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000);page.evaluate("Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(i=>i.decode().catch(()=>{})))");page.evaluate('window.scrollTo(0,0)')
 try:
  for route in routes:
   for w in [390,1440]:
    load(oldpages,oldcss,oldidx,route,w);page.screenshot(path=str(out/f'before-{route[1:]}-{w}.png'),timeout=15000)
  for route in routes:
   for w in ([375,390,768,1024,1440,1920,2560] if route=='/services' else [390,768,1440]):
    load(pages,css,idx,route,w)
    r=page.evaluate('''()=>{const m=document.querySelector('main'),shown=e=>e.getClientRects().length>0;return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:m.querySelectorAll('h1').length,brokenImages:[...m.querySelectorAll('img[src]')].filter(e=>shown(e)&&!e.naturalWidth).map(e=>e.alt),overflow:[...m.querySelectorAll('h1,h2,h3')].filter(e=>shown(e)&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent)}}''');r.update(route=route);r['passed']=r['scrollWidth']<=w and r['h1']==1 and not r['brokenImages'] and not r['overflow'];results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440]:
     page.screenshot(path=str(out/f'after-{route[1:]}-{w}.png'),timeout=15000)
     if route=='/services':
      for sel,name in [('.b2b-discovery','discovery'),('.b2b-science','science'),('.b2b-journey','journey'),('.b2b-partner','partner'),('.b2b-faq','faq')]:page.locator(sel).screenshot(path=str(out/f'{name}-{w}.png'),timeout=15000)
   hrefs=page.locator('main a[href]').evaluate_all('(els)=>els.map(a=>a.getAttribute("href"))');missing=sorted(set(h.split('?')[0].split('#')[0] for h in hrefs if h.startswith('/') and h.split('?')[0].split('#')[0] not in pages));anchors=page.evaluate('''()=>[...document.querySelectorAll('main a[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).map(a=>a.getAttribute('href'))''');check(route+' route/anchor inventory',not missing and not anchors,missing=missing,anchors=anchors);check(route+' no borrowed images',page.locator('.b2b-story img').count()==0)
   if route!='/services':check(route+' quote association',page.locator('.b2b-hero a.button').first.get_attribute('href')=='/contact-us?type=quote&service='+route[1:])
  load(pages,css,idx,'/services',390);check('Five published offerings',page.locator('.b2b-discovery article').count()==5);check('Dark hero CTA contrast corrected',page.locator('.b2b-hero .button.outline').evaluate("e=>getComputedStyle(e).color==='rgb(255, 255, 255)'"));check('Dark hero link contrast corrected',page.locator('.b2b-hero-index .editorial-link').evaluate("e=>getComputedStyle(e).color==='rgb(213, 237, 187)'"))
  page.locator('.b2b-index-layout nav a').first.click();check('Service discovery anchor',page.evaluate("location.hash.startsWith('#service-')"))
  detail=page.locator('.b2b-ledger details').first;detail.locator('summary').focus();page.keyboard.press('Enter');check('Keyboard opens disclosure',detail.get_attribute('open') is not None);page.keyboard.press('Enter');check('Keyboard closes disclosure',detail.get_attribute('open') is None)
  faq=page.locator('.b2b-faq details').first;faq.locator('summary').click();check('FAQ opens',faq.get_attribute('open') is not None);faq.locator('summary').click();check('FAQ closes',faq.get_attribute('open') is None)
  check('Text alternative for scene',page.locator('.b2b-science .about-scene-fallback').count()==1);check('Film target exists','id="industrial-film"' in pages['/manufacturing'])
  load(pages,css,idx,'/contact-us',390);check('Published service selector',page.locator('select').filter(has=page.locator('option',has_text='Third-party manufacturing')).count()==1);page.screenshot(path=str(out/'enquiry-390.png'),timeout=15000)
  for file in sys.argv[3:5]:
   for w in [390,1440]:
    page.set_viewport_size({'width':w,'height':900});page.set_content(Path(file).read_text(),wait_until='domcontentloaded',timeout=15000);check(Path(file).stem+' layout '+str(w),page.evaluate('document.documentElement.scrollWidth<=innerWidth'));page.screenshot(path=str(out/(Path(file).stem+'-'+str(w)+'.png')),timeout=15000)
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline source markup, native interactions and simulated admin fixtures only'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
