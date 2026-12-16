from pathlib import Path
import json,sys,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module10';ev=root/'docs/evidence/module10';out.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[]
def check(name,passed,**extra):checks.append(dict(name=name,passed=bool(passed),**extra));print(name,bool(passed),flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
 page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('https://rklifecare.com/**',lambda route:route.abort())
 def load(pgs,sty,ix,route,w):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000);page.add_script_tag(content=(root/'scripts/module10-preview.js').read_text()+'\nbindCertificatePreview(document);');page.evaluate('window.scrollTo(0,0)')
 try:
  for w in [390,1440]:
   load(oldpages,oldcss,oldidx,'/certificate',w);page.screenshot(path=str(out/f'before-certificate-{w}.png'),timeout=15000)
  for route in ['/quality-assurance','/quality-control','/certificate']:
   for w in [375,390,768,1024,1440,1920,2560]:
    load(pages,css,idx,route,w)
    r=page.evaluate('''()=>{const m=document.querySelector('main'),shown=e=>e.getClientRects().length>0;return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:m.querySelectorAll('h1').length,brokenImages:[...m.querySelectorAll('img[src]')].filter(e=>shown(e)&&!e.naturalWidth&&e.complete).map(e=>e.alt),overflow:[...m.querySelectorAll('h1,h2,h3')].filter(e=>shown(e)&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent)}}''');r.update(route=route);r['passed']=r['scrollWidth']<=w and r['h1']==1 and not r['brokenImages'] and not r['overflow'];results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440]:page.screenshot(path=str(out/f'after-{route[1:]}-{w}.png'),timeout=15000)
   hrefs=page.locator('main a[href]').evaluate_all('(els)=>els.map(a=>a.getAttribute("href"))');missing=sorted(set(h.split('?')[0].split('#')[0] for h in hrefs if h.startswith('/') and h.split('?')[0].split('#')[0] not in pages));check(route+' internal route inventory',not missing,missing=missing)
  load(pages,css,idx,'/quality-assurance',1440);check('Forest hero primary CTA contrast',page.locator('.quality-hero .button').first.evaluate("e=>getComputedStyle(e).color==='rgb(16, 45, 35)'&&getComputedStyle(e).backgroundColor==='rgb(213, 237, 187)'"));check('Quality text fallback',page.locator('.quality-science .about-scene-fallback').count()==1);d=page.locator('.quality-journey details').first;d.locator('summary').focus();page.keyboard.press('Enter');check('Quality disclosure opens',d.get_attribute('open') is not None);page.keyboard.press('Enter');check('Quality disclosure closes',d.get_attribute('open') is None);page.locator('.quality-journey').screenshot(path=str(out/'journey.png'));page.locator('.quality-science').screenshot(path=str(out/'science.png'))
  load(pages,css,idx,'/certificate',390);check('Three document records',page.locator('.cert-record').count()==3);check('No certificate images requested initially',page.locator('.cert-record img').count()==0);check('Expired registration identified','Expired by printed date' in page.locator('.cert-record').last.inner_text());check('All source links preserve actual URLs',all(u.startswith('https://rklifecare.com/uploads/modules/certifications-accreditation/') for u in page.locator('.cert-record a[href^="https"]').evaluate_all('(els)=>els.map(a=>a.href)')))
  trigger=page.locator('.cert-view-trigger').first;trigger.click();dialog=page.locator('.cert-dialog[open]');check('Dialog opens',dialog.count()==1);page.wait_for_function("document.querySelector('.cert-dialog[open] [role=status]').textContent.includes('could not be loaded')");check('Remote failure clearly disclosed','could not be loaded' in dialog.inner_text());dialog.locator('[data-cert-action="in"]').click();check('Zoom control state',dialog.locator('[data-cert-action="reset"]').inner_text()=='Reset 125%');dialog.locator('[data-cert-action="reset"]').click();check('Reset control state',dialog.locator('[data-cert-action="reset"]').inner_text()=='Reset 100%');page.screenshot(path=str(out/'viewer-offline-error-390.png'));page.keyboard.press('Escape');check('Escape closes modal',page.locator('.cert-dialog[open]').count()==0);check('Focus restored',trigger.evaluate('e=>e===document.activeElement'));check('Quality enquiry CTA',page.locator('main a[href="/contact-us?type=quality"]').count()>=1)
  for file in sys.argv[3:]:
   for w in [390,1440]:
    page.set_viewport_size({'width':w,'height':900});page.set_content(Path(file).read_text(),wait_until='domcontentloaded',timeout=15000);check(Path(file).stem+' layout '+str(w),page.evaluate('document.documentElement.scrollWidth<=innerWidth'));page.screenshot(path=str(out/(Path(file).stem+'-'+str(w)+'.png')),timeout=15000)
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline source JSX fixtures, native disclosures, offline certificate adapter with remote failure deliberately simulated; no live Next.js, document download or DB'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
