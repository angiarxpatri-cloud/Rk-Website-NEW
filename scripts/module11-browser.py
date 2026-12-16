from pathlib import Path
import json,sys,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module11';ev=root/'docs/evidence/module11';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[]
routes=['/','/about-us','/products','/manufacturing','/services','/quality-assurance','/product/cefuroxime-sodium-for-injection-500mg']
def check(name,passed):checks.append({'name':name,'passed':bool(passed)});print(name,passed,flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader'],timeout=10000)
 page=b.new_page(reduced_motion='reduce');page.set_default_timeout(6000);page.on('pageerror',lambda e:errors.append(str(e)))
 cap=page.evaluate("()=>({ua:navigator.userAgent,webgl2:!!document.createElement('canvas').getContext('webgl2'),webgl1:!!document.createElement('canvas').getContext('webgl'),cores:navigator.hardwareConcurrency})")
 print(cap,flush=True)
 def load(pgs,sty,ix,route,w):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000);page.evaluate("document.querySelectorAll('details').forEach(d=>{if(d.querySelector('.scientific-viewer'))d.open=true})")
 try:
  for route in routes:
   slug=route.strip('/').replace('/','-') or 'home'
   for w in [375,390,768,1024,1440,1920,2560]:
    load(pages,css,idx,route,w)
    r=page.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,viewers:[...document.querySelectorAll('.scientific-viewer')].map(e=>({preset:e.dataset.sciencePreset,controlsHidden:getComputedStyle(e.querySelector('.scientific-toolbar')).display==='none',fallbackVisible:getComputedStyle(e.querySelector('.scene-fallback')).opacity==='1',width:e.getBoundingClientRect().width,broken:[...e.querySelectorAll('img[src]')].some(i=>i.complete&&!i.naturalWidth)}))})''')
    r.update(route=route);r['passed']=r['scrollWidth']<=w and all(v['controlsHidden'] and v['fallbackVisible'] and not v['broken'] for v in r['viewers']);results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440]:
     for i,viewer in enumerate(page.locator('.scientific-viewer').all()):
      if viewer.is_visible():viewer.screenshot(path=str(out/f'{slug}-{i}-{w}.png'),timeout=12000)
   if route in oldpages:
    load(oldpages,oldcss,oldidx,route,1440)
    if page.locator('.scientific-viewer').count():page.locator('.scientific-viewer').first.screenshot(path=str(out/f'before-{slug}-1440.png'),timeout=12000)
  check('All selected route layouts have no horizontal overflow',all(r['scrollWidth']<=r['width'] for r in results));check('All 8 scene presets appear in source fixtures',len(set(v['preset'] for r in results for v in r['viewers']))==8)
  load(pages,css,idx,'/',1440)
  science=(root/'src/visualization/scene-policy.mjs').read_text().replace('export ','')+'\n'+(root/'scripts/v18-webgl-preview.js').read_text()
  page.add_script_tag(content='(()=>{const mount=document.querySelector(".rk-public");const ASSETS={};'+science+'})()')
  v=page.locator('.scientific-viewer[data-science-preset=home]').first;v.scroll_into_view_if_needed();v.locator('[data-science-action=activate]').click();check('Reduced motion stays static',v.locator('.scientific-toolbar').is_hidden() and 'reduced motion' in v.locator('.scientific-status').inner_text())
  page.emulate_media(reduced_motion='no-preference');load(pages,css,idx,'/',1440);page.add_script_tag(content='(()=>{const mount=document.querySelector(".rk-public");const ASSETS={};'+science+'})()');v=page.locator('.scientific-viewer[data-science-preset=home]').first;v.scroll_into_view_if_needed();v.locator('[data-science-action=activate]').click();check('WebGL unavailable keeps visible fallback',v.locator('.scene-fallback').is_visible() and v.locator('.scientific-toolbar').is_hidden() and 'static alternative' in v.locator('.scientific-status').inner_text() if not cap['webgl2'] else True)
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'capabilities':cap,'scope':'Offline source JSX and independent native preview adapter; no live R3F or GSAP'},indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
