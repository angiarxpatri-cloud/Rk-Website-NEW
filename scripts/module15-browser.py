from pathlib import Path
import sys,json,shutil,base64
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=root/'docs/screenshots/module15';ev=root/'docs/evidence/module15';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
def parts(s):return json.JSONDecoder().raw_decode(s[s.index('const PAGES=')+12:])[0],s.split('<style>',1)[1].split('</style>',1)[0]
old,oldcss=parts(Path(sys.argv[1]).read_text());pages,css=parts(Path(sys.argv[2]).read_text());blogs=json.loads((root/'content/site.json').read_text())['blogs'];policy='\n'.join(l.replace('export ','',1) for l in (root/'src/editorial-policy.mjs').read_text().splitlines() if not l.startswith('import '));adapter=(root/'scripts/module15-preview.js').read_text();results=[];checks=[];errors=[]
def fixture(ps,style,route):
 soup=BeautifulSoup(ps[route],'html.parser')
 for el in soup.select('script,source'):el.decompose()
 for el in soup.select('img'):
  src=el.get('src','');el.attrs.pop('srcset',None);el.attrs.pop('loading',None);f=root/'public'/src.lstrip('/')
  if src.startswith('/') and f.is_file():el['src']='data:'+('image/svg+xml' if f.suffix=='.svg' else 'image/webp' if f.suffix=='.webp' else 'image/png')+';base64,'+base64.b64encode(f.read_bytes()).decode()
  else:el.attrs.pop('src',None)
 for el in soup.select('video'):el.attrs.pop('poster',None)
 return '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+style+'</style></head><body>'+str(soup)+'</body></html>'
def check(n,v):checks.append({'name':n,'passed':bool(v)});print(n,bool(v),flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=15000);page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 def load(ps,style,route,w,bind=True):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(ps,style,route),wait_until='domcontentloaded',timeout=15000)
  if bind:page.add_script_tag(content='(()=>{'+policy+'\n'+adapter+'\nbindEditorialPreview(document,'+json.dumps(blogs)+');})();')
  page.evaluate('async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))}')
 try:
  for w in [390,1440]:
   load(old,oldcss,'/blog',w,False);page.screenshot(path=str(out/f'before-{w}.png'))
  route='/blog/'+blogs[0]['slug']
  for path in ['/blog',route,'/news','/blog/category/manufacturing']:
   for w in [320,375,390,768,1024,1440,1920,2560]:
    load(pages,css,path,w);r=page.evaluate('()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,headings:document.querySelectorAll("main h1").length,broken:[...document.querySelectorAll("img[src]")].filter(i=>i.complete&&!i.naturalWidth).length})');r['route']=path;r['passed']=r['scrollWidth']<=w and r['headings']==1 and not r['broken'];results.append(r);print(path,w,r['passed'],flush=True)
    if w in [390,1440]:page.screenshot(path=str(out/(('article' if path==route else path.strip('/').replace('/','-'))+f'-{w}.png')))
  load(pages,css,'/blog',1440);sec=page.locator('.editorial-discovery');check('Six records on first page',sec.locator('.editorial-row').count()==6);sec.locator('.editorial-pagination button').last.click();check('Three on second page',sec.locator('.editorial-row').count()==3);sec.locator('input[type=search]').fill('lyophilization');page.wait_for_timeout(350);check('Debounced search',sec.locator('.editorial-row').count()==2);sec.locator('input[type=search]').fill('lyophilization missing');page.wait_for_timeout(350);check('All-term empty result',sec.locator('.editorial-empty').is_visible());sec.locator('.editorial-filters button').click();check('Clear filters',sec.locator('.editorial-row').count()==6);sec.locator('select').first.select_option('manufacturing');check('Topic filter',sec.locator('.editorial-row').count()==3);sec.locator('select').last.select_option('oldest');check('Oldest ordering','2026-08-03' in sec.locator('.editorial-row').first.inner_text());sec.screenshot(path=str(out/'filters-1440.png'));load(pages,css,'/blog/category/manufacturing',390);check('Topic route preselected',page.locator('.editorial-filters select').first.input_value()=='manufacturing' and page.locator('.editorial-row').count()==3);load(pages,css,'/news',390);check('No fictional news',page.locator('.editorial-row').count()==0 and 'No verified' in page.locator('.editorial-empty').inner_text());load(pages,css,route,390);check('Source summary clearly labeled','source-based summary' in page.locator('#editorial-body').inner_text().lower());check('Canonical share URL',page.locator('.editorial-tools input').input_value()=='https://rklifecare.com'+route);check('WhatsApp actual link',page.locator('.editorial-tools a').filter(has_text='WhatsApp').get_attribute('href').startswith('https://wa.me/?text='));check('Original article link',page.locator('#editorial-body a').get_attribute('href')==blogs[0]['source']);check('No nonexistent headings',page.locator('.editorial-tools nav').count()==0);page.evaluate('document.querySelector(".editorial-related").scrollIntoView({block:"start"})');page.wait_for_timeout(150);check('Reading progress reaches end',page.locator('progress').evaluate('e=>e.value')>=90)
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline source JSX/CSS and explicit preview adapter; no hydrated Next.js/CMS'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
