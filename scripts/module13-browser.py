from pathlib import Path
import json,sys,shutil
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module13';ev=root/'docs/evidence/module13';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
# Extract baseline public references from the actual shared policy, not test markets.
import subprocess
loc=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {COMPANY_LOCATIONS} from './src/global-policy.mjs';import {ISO_COUNTRIES} from './src/data/iso-countries.mjs';console.log(JSON.stringify([COMPANY_LOCATIONS,ISO_COUNTRIES]));"],cwd=root,text=True))
js=(root/'scripts/module13-preview.js').read_text();results=[];checks=[];errors=[];perf={}
def check(name,passed):
 checks.append(dict(name=name,passed=bool(passed)));print(name,passed,flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=15000)
 page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
 def load(pgs,sty,ix,route,w,query=''):
  page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pgs,sty,ix,route),wait_until='domcontentloaded',timeout=15000)
  page.evaluate('''async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));}''')
  page.add_script_tag(content=js+'\nbindGlobalPreview(document,'+json.dumps(loc[0])+','+json.dumps(loc[1])+',new URLSearchParams('+json.dumps(query)+'));')
 try:
  for w in [390,1440]:
   load(oldpages,oldcss,oldidx,'/pharma-exports-from-india',w);page.screenshot(path=str(out/f'before-export-{w}.png'))
  for route in ['/global-presence','/pharma-exports-from-india','/contact-us','/']:
   slug=route.strip('/').replace('/','-') or 'home'
   for w in [320,375,390,768,1024,1440,1920,2560]:
    load(pages,css,idx,route,w,'type=export' if route=='/contact-us' else '')
    r=page.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,headline:!!document.querySelector('main h1'),broken:[...document.querySelectorAll('img[src]')].filter(i=>i.complete&&!i.naturalWidth).length,nav:document.querySelector('.nav').scrollWidth<=document.querySelector('.nav').clientWidth+2})''');r.update(route=route);r['passed']=r['scrollWidth']<=w and r['headline'] and not r['broken'] and r['nav'];results.append(r);print(route,w,r['passed'],flush=True)
    if w in [390,1440] and route!='/':page.screenshot(path=str(out/f'{slug}-{w}.png'))
  load(pages,css,idx,'/global-presence',1440);panel=page.locator('.global-market-panel');panel.scroll_into_view_if_needed();check('Hero CTA contrast',page.locator('.global-hero .eyebrow').evaluate('e=>getComputedStyle(e).color')=='rgb(185, 223, 191)' and page.locator('.global-hero .global-outline').evaluate('e=>getComputedStyle(e).color')=='rgb(255, 255, 255)');check('Baseline company references only',panel.locator('[data-market-id]:visible').count()==2);check('Explicit no verified markets notice',panel.locator('.global-market-notice').is_visible());page.locator('.global-geography').screenshot(path=str(out/'directory-1440.png'))
  panel.locator('input').fill('Jhajjar');check('City search',panel.locator('[data-market-id]:visible').count()==1);panel.locator('[data-market-id="factory"]').focus();page.keyboard.press('Enter');check('Keyboard selection',panel.locator('.global-selected h3').inner_text().startswith('Jhajjar'));check('Selected reference not an export market',panel.locator('.global-selected .eyebrow').inner_text().strip().lower()=='facility');check('Business CTA not mislabeled as verified export market',panel.locator('.global-selected a').get_attribute('href')=='/contact-us?type=export');panel.locator('input').fill('India');check('Search by country name',panel.locator('[data-market-id]:visible').count()==2);panel.locator('select').select_option('markets');check('No fabricated markets',panel.locator('[data-market-id]:visible').count()==0 and panel.locator('.global-market-empty').is_visible());panel.locator('input').fill('');panel.locator('select').select_option('company');check('Company relationship filter',panel.locator('[data-market-id]:visible').count()==2)
  check('Reduced motion globe alternative stays visible',page.locator('.global-earth .scene-fallback').is_visible() and not page.locator('.global-earth .scientific-toolbar').is_visible());check('Globe technical texture poster decoded',page.locator('.global-earth .scene-fallback').evaluate('e=>e.naturalWidth>0'))
  page.locator('.global-journey summary').first.click();check('Business journey disclosure',page.locator('.global-journey details').first.evaluate('e=>e.open'));page.locator('.global-journey summary').first.click();check('Business journey collapse',not page.locator('.global-journey details').first.evaluate('e=>e.open'))
  load(pages,css,idx,'/global-presence',390);page.locator('.global-market-panel').screenshot(path=str(out/'directory-390.png'));check('Mobile location selection accessible',page.locator('[data-market-id="office"]').bounding_box()['height']>=44)
  load(pages,css,idx,'/contact-us',390,'type=export&destination=IN');form=page.locator('form.form');check('Export destination prefill',form.locator('select[name=destinationCode]').input_value()=='IN');check('Export type prefill',form.locator('select[name=type]').input_value()=='Export');form.locator('input[type=search]').fill('India');check('Searchable contact country',form.locator('select[name=countryCode] option[value=IN]').count()==1 and form.locator('select[name=countryCode] option[value=BR]').count()==0);form.locator('select[name=countryCode]').select_option('IN');check('Contact country independent of editable destination',form.locator('select[name=destinationCode]').select_option('BR')==['BR'] and form.locator('select[name=countryCode]').input_value()=='IN');form.screenshot(path=str(out/'international-form-390.png'));form.locator('select[name=type]').select_option('Manufacturing');check('Destination hidden for unrelated enquiry types',not form.locator('select[name=destinationCode]').is_visible());load(pages,css,idx,'/contact-us',1440,'type=quote&destination=IN');check('Quotation destination prefill',page.locator('select[name=type]').input_value()=='Request a quote' and page.locator('select[name=destinationCode]').input_value()=='IN')
  perf=page.evaluate('''()=>({webgl1:!!document.createElement('canvas').getContext('webgl'),webgl2:!!document.createElement('canvas').getContext('webgl2'),scope:'Headless browser capability probe only; no runtime GPU metrics'})''');print(perf,flush=True)
 finally:
  b.close();(ev/'browser-results.json').write_text(json.dumps(dict(layouts=results,checks=checks,pageErrors=errors,performance=perf,scope='Offline source JSX/CSS and explicit directory/form adapter; no React/Next/MongoDB execution'),indent=2));print('RESULT',sum(x['passed'] for x in results),len(results),sum(x['passed'] for x in checks),len(checks),'errors',errors,flush=True)
