"""Offline source fixture, not hydrated Next.js."""
from pathlib import Path
import json,sys,shutil,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module05';ev=root/'docs/evidence/module05';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000);page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
  def load(pgs,sty,ix,w):
   page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,'/'),wait_until='domcontentloaded',timeout=15000);page.evaluate("Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(i=>i.decode().catch(()=>{})))")
  for w in [390,1440]:
   load(oldpages,oldcss,oldidx,w);page.screenshot(path=str(out/f'before-{w}.png'),full_page=True,timeout=20000)
  for w in [375,390,768,1024,1440,1920,2560]:
   load(pages,css,idx,w)
   r=page.evaluate('''()=>{const root=document.querySelector('main');const shown=e=>e.getClientRects().length>0;const images=[...root.querySelectorAll('img[src]')].filter(shown);return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,documentHeight:document.documentElement.scrollHeight,sections:[...root.querySelectorAll('section')].filter(shown).length,brokenImages:images.filter(i=>!i.naturalWidth).map(i=>i.alt),h1:root.querySelectorAll('h1').length,headingOverflow:[...root.querySelectorAll('h1,h2,h3')].filter(e=>shown(e)&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent),missingAnchors:[...root.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(a=>a.length>1&&!document.getElementById(a.slice(1)))}}''')
   r['passed']=r['scrollWidth']<=w and not r['brokenImages'] and r['h1']==1 and not r['headingOverflow'] and not r['missingAnchors'];results.append(r);print(w,r,flush=True)
   page.screenshot(path=str(out/f'after-{w}.png'),full_page=True,timeout=25000)
   if w in (390,1440):
    for sel,name in [('.home-service-ledger','services'),('.home-insights-list','insights'),('.home-contact-panel','contact'),('#portfolio','portfolio')]:
     if page.locator(sel).count():page.locator(sel).first.screenshot(path=str(out/f'{name}-{w}.png'),timeout=15000)
  load(pages,css,idx,390)
  faq=page.locator('.faq summary').first
  if faq.count():
   faq.click();checks.append({'name':'FAQ expands','passed':faq.locator('..').get_attribute('open') is not None});faq.click();checks.append({'name':'FAQ collapses','passed':faq.locator('..').get_attribute('open') is None})
  hrefs=page.locator('main a[href]').evaluate_all('(els)=>els.map(a=>a.getAttribute("href"))');missing=sorted(set(h.split('?')[0].split('#')[0] for h in hrefs if h.startswith('/') and h.split('?')[0].split('#')[0] not in pages));checks.append({'name':'Internal link targets exist in baseline snapshot inventory','passed':not missing,'missing':missing})
  checks.append({'name':'Contact telephone and email links','passed':page.locator('.home-contact-panel a[href^="tel:"]').count()>=1 and page.locator('.home-contact-panel a[href^="mailto:"]').count()>=1})
  checks.append({'name':'Hero and corporate film controls retained','passed':page.locator('.facility-video-toggle').count()==1 and page.locator('.facility-film-poster').count()==1})
  b.close()
finally:
 (ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Static source fixture; genuine remote photos omitted; no live React, database, or GSAP execution'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
