"""Verify real browser fallback when WebGL is denied; no fabricated 3D or FPS results."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys,shutil
root=Path(__file__).resolve().parents[1];shots=root/'docs/screenshots/v18';shots.mkdir(parents=True,exist_ok=True)
preview=Path(sys.argv[1]).read_text();checks={};errors=[];capabilities={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for label,width,height,motion in [('desktop',1440,900,'no-preference'),('mobile',390,844,'no-preference'),('tablet',768,1024,'reduce')]:
  page=b.new_page(viewport={'width':width,'height':height},is_mobile=label=='mobile',has_touch=label=='mobile',reduced_motion=motion);page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(preview,wait_until='load');page.wait_for_selector('.facility-hero')
  capabilities[label]=page.evaluate("()=>({webgl2:!!document.createElement('canvas').getContext('webgl2'),webgl1:!!document.createElement('canvas').getContext('webgl')})")
  for kind in ['vial','molecule','globe']:
   r=page.locator(f'[data-science-kind={kind}]').first;r.scroll_into_view_if_needed();r.locator('img.scene-fallback').evaluate('i=>i.decode()');checks[label+'_'+kind+'_poster_loaded']=r.locator('img.scene-fallback').evaluate('i=>i.naturalWidth>0');r.locator('[data-science-action=activate]').click();page.wait_for_timeout(150)
   if motion=='reduce' or not capabilities[label]['webgl2']:
    checks[label+'_'+kind+'_fallback']=r.locator('canvas').count()==0 and r.locator('.scientific-toolbar').evaluate('e=>e.hidden') and ('static' in r.locator('.scientific-status').inner_text().lower());
   r.screenshot(path=str(shots/(kind+'-'+label+'-fallback.png')))
  checks[label+'_no_overflow']=page.evaluate('document.documentElement.scrollWidth<=innerWidth+1');checks[label+'_hero_paused_offscreen']=page.locator('.facility-background').evaluate('v=>v.paused');page.evaluate("location.hash='/products';show()");checks[label+'_catalog_generic_model_labeled']='not a model of any listed medication' in page.locator('.category-science').inner_text();checks[label+'_catalog_data']=page.locator('.product-card').count()==12;product=page.locator('.product-card a').first.get_attribute('href');page.evaluate('(p)=>{location.hash=p;show()}',product);d=page.locator('.generic-vial-disclosure');d.locator('summary').click();checks[label+'_detail_generic_model_labeled']='not a model, photograph, packaging specification' in d.inner_text();checks[label+'_detail_model_visible']=d.locator('.scientific-viewer').is_visible();page.close()
 b.close()
report={'scope':'Chromium offline JSX preview, real fallback images, no WebGL context; not R3F runtime','capabilities':capabilities,'checks':checks,'passed':sum(checks.values()),'total':len(checks),'page_errors':errors,'fps':None,'gpu_memory':None};(root/'docs/v18-fallback-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2));sys.exit(0 if all(checks.values()) and not errors else 1)
