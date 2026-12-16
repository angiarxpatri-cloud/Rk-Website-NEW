from pathlib import Path
import sys,json,shutil,base64
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=root/'docs/screenshots/module16';ev=root/'docs/evidence/module16';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
def parts(s):return json.JSONDecoder().raw_decode(s[s.index('const PAGES=')+12:])[0],s.split('<style>',1)[1].split('</style>',1)[0]
old,oldcss=parts(Path(sys.argv[1]).read_text());pages,css=parts(Path(sys.argv[2]).read_text());adapter=(root/'scripts/module16-preview.js').read_text();results=[];checks=[];errors=[]
def fixture(ps,style,route):
 soup=BeautifulSoup(ps[route],'html.parser')
 for el in soup.select('script,source'):el.decompose()
 for el in soup.select('img'):
  src=el.get('src','');el.attrs.pop('srcset',None);el.attrs.pop('loading',None);f=root/'public'/src.lstrip('/')
  if src.startswith('/') and f.is_file():el['src']='data:'+('image/svg+xml' if f.suffix=='.svg' else 'image/webp' if f.suffix=='.webp' else 'image/png')+';base64,'+base64.b64encode(f.read_bytes()).decode()
  else:el.attrs.pop('src',None)
 return '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+style+'</style></head><body>'+str(soup)+'</body></html>'
def check(n,v):checks.append({'name':n,'passed':bool(v)});print(n,bool(v),flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 def load(ps,style,route,w,bind=True):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(ps,style,route),wait_until='domcontentloaded',timeout=15000)
  if bind:page.add_script_tag(content='(()=>{'+adapter+'\nbindContactPreview(document);})();')
  page.evaluate('async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))}')
 try:
  for w in [390,1440]:
   load(old,oldcss,'/contact-us',w,False);page.screenshot(path=str(out/f'before-{w}.png'))
  for route in ['/contact-us','/business-enquiry','/request-a-quote']:
   for w in [320,375,390,768,1024,1440,1920,2560]:
    load(pages,css,route,w);r=page.evaluate('()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,headings:document.querySelectorAll("main h1").length,broken:[...document.querySelectorAll("img[src]")].filter(i=>i.complete&&!i.naturalWidth).length})');r['route']=route;r['passed']=r['scrollWidth']<=w and r['headings']==1 and not r['broken'];results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440]:page.screenshot(path=str(out/(route.strip('/')+f'-{w}.png')))
  load(pages,css,'/contact-us',390);check('Official primary tel link',page.locator('.contact-direct a[href="tel:+919891166686"]').count()==1);check('Official secondary tel link',page.locator('.contact-direct a[href="tel:+919811225580"]').count()==1);check('Official email link',page.locator('.contact-direct a[href="mailto:info@rklifecare.com"]').count()==1);check('Two address searches',page.locator('.contact-location-grid a[href^="https://www.google.com/maps/search/"]').count()==2);page.locator('.contact-locations').screenshot(path=str(out/'locations-mobile.png'))
  f=page.locator('.contact-form-panel form');f.locator('[name=type]').select_option('Other');check('General enquiry hides quantity',not f.locator('[name=quantity]').is_visible());f.locator('[name=type]').select_option('Manufacturing');check('Manufacturing displays quantity',f.locator('[name=quantity]').is_visible());load(pages,css,'/request-a-quote',390);f=page.locator('.contact-form-panel form');check('Dedicated RFQ default',f.locator('[name=type]').input_value()=='Request a quote');check('Consent is required',f.locator('[name=consent]').get_attribute('required') is not None);check('No initial confirmation',page.locator('.enquiry-confirmation').count()==0);f.evaluate('(e)=>e.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}))');check('Offline quotation review',f.locator('.preview-quote-review').is_visible());f.evaluate('(e)=>e.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}))');check('Offline no fake success','No enquiry reference' in f.locator('.form-status').inner_text());f.screenshot(path=str(out/'form-mobile.png'))
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline JSX/CSS and preview-only adapter; no live Next.js, MongoDB, submission or delivery'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
