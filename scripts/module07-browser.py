"""Offline source fixture, not live Next.js. Catalog adapter uses shared matching function."""
from pathlib import Path
import json,sys,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module07';ev=root/'docs/evidence/module07';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
products=json.loads((root/'content/site.json').read_text())['products'];snapshots=decoder.raw_decode(new[new.index('CATALOG_SNAPSHOTS=')+len('CATALOG_SNAPSHOTS='):])[0]
productjs='function productResultsPreview'+(root/'src/qa-policy.mjs').read_text().split('export function productResults')[1].split('// Preserve')[0].replace('export function clampPage','function clampPagePreview')
catalogjs=(root/'scripts/v17-preview-interactions.js').read_text().split('/* Catalog preview')[1];catalogjs=catalogjs[catalogjs.index('const catalogCards'):]
results=[];checks=[];errors=[]
def check(name,passed):checks.append(dict(name=name,passed=bool(passed)));print(name,bool(passed),flush=True)
def markup(pgs,sty,ix,route,interactive=False):
 s=fixture(pgs,sty,ix,route)
 if interactive:
  js='const mount=document.querySelector(".rk-public");const CATALOG_PRODUCTS='+json.dumps(products)+';const CATALOG_SNAPSHOTS='+json.dumps(snapshots)+';function assets(){};'+productjs+';'+catalogjs+';resetCatalog();'
  s=s.replace('</body>','<script>(()=>{'+js+'})()</script></body>')
 return s
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
  page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
  def load(pgs,sty,ix,route,w,interactive=False):
   page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(markup(pgs,sty,ix,route,interactive),wait_until='domcontentloaded',timeout=15000);page.evaluate("Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(i=>i.decode().catch(()=>{})))");page.evaluate('window.scrollTo(0,0)')
  sample='/product/'+products[0]['slug'];major=['/products','/human-dry-injection','/veterinary-dry-injections',sample,'/contact-us']
  for route in major[:4]:
   for w in [390,1440]:
    load(oldpages,oldcss,oldidx,route,w);page.screenshot(path=str(out/f'before-{route.split("/")[-1]}-{w}.png'),timeout=15000)
  for route in major:
   for w in [375,390,768,1024,1440,1920]:
    load(pages,css,idx,route,w)
    r=page.evaluate('''()=>{const m=document.querySelector('main'),shown=e=>e.getClientRects().length>0;return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:m.querySelectorAll('h1').length,brokenImages:[...m.querySelectorAll('img[src]')].filter(e=>shown(e)&&!e.naturalWidth).map(e=>e.alt),overflow:[...m.querySelectorAll('h1,h2,h3')].filter(e=>shown(e)&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent)}}''');r.update(route=route);r['passed']=r['scrollWidth']<=w and r['h1']==1 and not r['brokenImages'] and not r['overflow'];results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440]:
     page.screenshot(path=str(out/f'after-{route.split("/")[-1]}-{w}.png'),timeout=15000)
     if route=='/products':
      page.locator('.catalog-heading').scroll_into_view_if_needed();page.screenshot(path=str(out/f'catalog-{w}.png'),timeout=15000)
  for product in products:
   route='/product/'+product['slug'];load(pages,css,idx,route,390)
   check('Detail '+product['slug'],page.locator('main h1').inner_text()==product['name'] and page.locator('main a[href="/contact-us?product='+product['slug']+'"]').count()>0 and page.evaluate('document.documentElement.scrollWidth<=innerWidth'))
  load(pages,css,idx,'/products',390,True)
  count=lambda:page.locator('.catalog-results-bar [role=status]').inner_text()
  check('34 published records, 12 first page',count()=='34 listed products' and page.locator('[data-product-slug]').count()==12)
  page.locator('[data-catalog-filter="veterinary"]').click();check('Veterinary category count',count()=='15 listed products')
  page.locator('.catalog-advanced summary').click();page.locator('[data-catalog-strength]').select_option('4000mg');check('Combined strength and category',count()=='1 listed products' and page.locator('[data-product-slug]').get_attribute('data-product-slug')=='ceftriaxone-sodium-for-injection-4000mg')
  page.locator('.catalog-clear').click();page.locator('.catalog-search-label input').fill('cefuroxime 500 mg');check('Exact strength search',count()=='1 listed products' and page.locator('[data-product-slug]').get_attribute('data-product-slug')=='cefuroxime-sodium-for-injection-500mg')
  page.locator('.catalog-search-label input').fill('not-existing-xyz');check('Empty search count',count()=='0 listed products')
  page.locator('.catalog-clear').click();page.locator('.catalog-sort summary').click();page.locator('.catalog-sort select').select_option('za');names=page.locator('[data-product-slug] h3').all_inner_texts();check('Z–A sorting',names==sorted(names,key=str.casefold,reverse=True))
  page.locator('.preview-catalog-pagination button').last.click();check('Next page','Page 2 of 3' in page.locator('.preview-catalog-pagination').inner_text())
  page.screenshot(path=str(out/'filters-390.png'),timeout=15000);b.close()
finally:
 (ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline source fixtures and shared pure catalog matching; no React hydration, MongoDB, admin or GSAP runtime'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
