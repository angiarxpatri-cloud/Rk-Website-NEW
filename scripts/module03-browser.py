"""Test offline source markup and shared preview adapter (not React/CMS runtime)."""
from pathlib import Path
import json,sys,shutil,base64
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=root/'docs/screenshots/module03';evidence=root/'docs/evidence/module03';out.mkdir(parents=True,exist_ok=True);evidence.mkdir(parents=True,exist_ok=True)
base=Path(sys.argv[1]).read_text();new=Path(sys.argv[2]).read_text();decoder=json.JSONDecoder()
def parts(s):return decoder.raw_decode(s[s.index('const PAGES=')+12:])[0],s.split('<style>',1)[1].split('</style>',1)[0],decoder.raw_decode(s[s.index('SEARCH_INDEX=')+13:])[0]
oldpages,oldcss,oldidx=parts(base);pages,css,idx=parts(new)
def fixture(pages,css,idx,route):
 soup=BeautifulSoup(pages[route],'html.parser')
 for el in soup.select('script,source'):el.decompose()
 for el in soup.select('img'):
  src=el.get('src','');el.attrs.pop('srcset',None);el.attrs.pop('loading',None)
  file=root/'public'/src.lstrip('/')
  if src.startswith('/') and file.is_file():
   mime='image/svg+xml' if file.suffix=='.svg' else 'image/webp' if file.suffix=='.webp' else 'image/png'
   el['src']='data:'+mime+';base64,'+base64.b64encode(file.read_bytes()).decode()
  else:el.attrs.pop('src',None)
 for el in soup.select('video'):el.attrs.pop('poster',None)
 adapter=(root/'scripts/v17-preview-interactions.js').read_text().split('let touchStart=null;')[0]
 rank=(root/'src/backend/search.mjs').read_text().replace('export function','function')
 group=(root/'src/backend/public-search.mjs').read_text().split('export const searchGroups=')[1].replace('export function groupedSearch','function groupedSearchPreview')
 js='const mount=document.querySelector(".rk-public");const SEARCH_INDEX='+json.dumps(idx)+';'+rank+'const searchGroups='+group+adapter+";window.addEventListener('scroll',()=>mount.querySelector('.luxury-header')?.classList.toggle('scrolled',window.scrollY>24),{passive:true});window.addEventListener('resize',()=>{if(innerWidth>1050)mount.querySelector('.mobile-navigation[open]')?.close();else closeMega()});mount.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.getAttribute('href')?.startsWith('/'))e.preventDefault()});"
 return '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body>'+str(soup)+'<script>(()=>{'+js+'})()</script></body></html>'
results=[];checks=[];errors=[]
def check(name,passed,**details):checks.append({'name':name,'passed':bool(passed),**details});print(name,passed,flush=True)
def layout(page,w,route):
 return page.evaluate('''()=>{const n=document.querySelector('.luxury-header .nav'),logo=n.querySelector('img'),r=n.getBoundingClientRect(),visible=e=>e.getClientRects().length>0;const children=[...n.children].filter(visible);return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,navScroll:n.scrollWidth,navWidth:n.clientWidth,navBounds:children.map(x=>{let r=x.getBoundingClientRect();return [r.left,r.right]}),logoRatio:logo.getBoundingClientRect().width/logo.getBoundingClientRect().height,logoDecoded:logo.naturalWidth>0,headerHeight:r.height,quoteVisible:visible(n.querySelector('.quote')),menuVisible:visible(n.querySelector('.menu-toggle'))}}''')
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000);page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
  def load(pgs,sty,ix,route,w):
   page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000)
  for w in [390,1440]:
   load(oldpages,oldcss,oldidx,'/',w);page.screenshot(path=str(out/f'before-header-{w}.png'),timeout=10000)
   if w==1440:
    page.locator('[aria-label="Products submenu"]').click();page.screenshot(path=str(out/'before-mega-1440.png'),timeout=10000)
  for route in ['/','/products','/contact-us']:
   for w in [320,375,390,430,768,1024,1280,1440,1920,2560]:
    load(pages,css,idx,route,w);r=layout(page,w,route);r.update(route=route);r['passed']=r['scrollWidth']<=w and r['navScroll']<=r['navWidth']+2 and r['logoDecoded'] and all(a>=-1 and z<=w+1 for a,z in r['navBounds']);results.append(r);print(route,w,r['passed'],flush=True)
    if route=='/' and w in [390,1440]:page.screenshot(path=str(out/f'after-header-{w}.png'),timeout=10000)
  load(pages,css,idx,'/',1440)
  button=page.locator('[aria-label="Products submenu"]');button.click();mega=page.locator('.luxury-mega:visible');check('Desktop mega menu opens',mega.count()==1);check('No unrelated menu image',mega.locator('img').count()==0);child=mega.locator('a[data-preview-href]').filter(has_text='Veterinary').first;child.hover();check('Preview changes on hover',mega.locator('.mega-preview:visible').get_attribute('data-preview-key')==child.get_attribute('data-preview-href'));child.focus();check('Preview changes on keyboard focus',mega.locator('.mega-preview:visible').inner_text().lower().find('veterinary')>=0);check('Editorial heading white on forest',mega.locator('.mega-preview:visible strong').evaluate('e=>getComputedStyle(e).color')=='rgb(255, 255, 255)');page.screenshot(path=str(out/'after-mega-1440.png'),timeout=10000);page.keyboard.press('Escape');check('Desktop Escape restores focus',page.evaluate('document.activeElement.getAttribute("aria-label")')=='Products submenu' and not mega.count());page.evaluate('window.scrollTo(0,600)');page.wait_for_timeout(100);check('Sticky scrolled state',page.locator('.luxury-header').evaluate('e=>e.classList.contains("scrolled")'))
  load(pages,css,idx,'/product/'+next(k.split('/product/')[1] for k in pages if k.startswith('/product/')),1440);check('Product detail parent active',page.locator('.desktop-links a[data-active=true]').inner_text()=='Products')
  load(pages,css,idx,'/',390);menu=page.locator('[aria-label="Open menu"]');menu.click();dialog=page.locator('.mobile-navigation[open]');check('Mobile native dialog open',dialog.count()==1);check('Background scroll lock',page.evaluate('getComputedStyle(document.body).overflow')=='hidden');dialog.locator('[aria-label="Products mobile submenu"]').click();check('Mobile product children expand',dialog.locator('.mobile-submenu:visible a').count()>=3);page.screenshot(path=str(out/'after-mobile-menu-390.png'),timeout=10000);dialog.locator('[aria-label="Close menu"]').click();check('Mobile focus restored',page.evaluate('document.activeElement.getAttribute("aria-label")')=='Open menu');menu.click();page.keyboard.press('Escape');check('Mobile Escape closes',not dialog.count());menu.click();page.set_viewport_size({'width':1440,'height':900});page.wait_for_timeout(100);check('Orientation/width transition closes mobile menu',not dialog.count())
  page.set_viewport_size({'width':390,'height':844});page.locator('[aria-label="Open search"]').click();d=page.locator('.luxury-search[open]');check('Search overlay open',d.count()==1);inp=d.locator('input');inp.fill('ceftriaxone');check('Search finds published product',d.locator('.search-result').count()>0 and 'ceftriaxone' in d.locator('.search-result').first.inner_text().lower());page.screenshot(path=str(out/'after-search-390.png'),timeout=10000);inp.fill('ceftriaxone nonexistent');check('Unmatched search shows empty state',d.locator('.search-empty').count()==1);inp.fill('ceftriaxone');inp.press('ArrowDown');check('Search arrow key focuses result',page.evaluate('document.activeElement.classList.contains("search-result")'));page.keyboard.press('Escape');check('Search Escape closes',not d.count());check('Search focus restored',page.evaluate('document.activeElement.getAttribute("aria-label")')=='Open search');check('Quote points to existing contact route',page.locator('.nav .quote').get_attribute('href')=='/contact-us?type=quote');b.close()
finally:
 (evidence/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Static source JSX and real shared preview search/menu adapter; not live Next.js/GSAP/CMS'},indent=2))
