from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys,shutil
root=Path(__file__).resolve().parents[1]; out=root/'docs/screenshots/v15';out.mkdir(parents=True,exist_ok=True)
report=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox']);page=b.new_page(reduced_motion='reduce');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for label,file in [('before',sys.argv[1]),('after',sys.argv[2])]:
  page.close();page=b.new_page(reduced_motion='reduce');page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(Path(file).read_text());page.wait_for_selector('.cinema')
  for w,h in [(390,844),(768,1024),(1440,900),(1920,1080)]:
   page.set_viewport_size({'width':w,'height':h});page.evaluate("()=>{location.hash='/';show()}");page.evaluate('Promise.all(Array.from(document.images).filter(x=>x.loading!=="lazy").map(x=>x.decode().catch(()=>{})))');page.screenshot(path=str(out/f'{label}-home-{w}.png'));result=page.evaluate('''()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,heroImage:document.querySelector('.cinema-picture img').naturalWidth,complete:document.querySelector('.cinema-picture img').complete})''');report.append({'version':label,**result,'passed':result['scroll']<=w+1 and result['heroImage']>0})
  if label=='after':
   page.set_viewport_size({'width':1440,'height':900});page.evaluate("()=>{location.hash='/';show()}")
   for selector,name in [('#introduction','intro'),('#portfolio','portfolio'),('#capabilities','manufacturing'),('#business-services','services'),('#quality','quality'),('.film-section','film'),('#global','global'),('.cert-section','certificates'),('.insights-section','insights'),('#partnership','partnership'),('.footer','footer')]:
    loc=page.locator(selector).first;loc.scroll_into_view_if_needed();page.wait_for_timeout(70);page.screenshot(path=str(out/f'after-{name}-1440.png'))
   for route in ['/about-us','/manufacturing','/services','/products','/certificate','/contact-us','/blog','/pharma-exports-from-india','/pharma-contract-manufacturing-in-india','/private-label-pharmaceutical-manufacturing-in-india','/infrastructure']:
    page.evaluate('(r)=>{location.hash=r;show()}',route);page.evaluate("Promise.all(Array.from(document.images).map(x=>{x.loading='eager';return x.decode().catch(()=>{})}))");r=page.evaluate('''()=>({images:document.images.length,missing:Array.from(document.images).filter(x=>!x.complete||!x.naturalWidth).length,overflow:document.documentElement.scrollWidth>innerWidth+1})''');report.append({'version':'after', 'route':route,**r,'passed':r['missing']==0 and not r['overflow']})
 b.close()
(root/'docs/evidence/v15/art-review.json').write_text(json.dumps({'results':report,'pageErrors':errors},indent=2));print(json.dumps({'checks':len(report),'passed':sum(r['passed'] for r in report),'errors':errors},indent=2))
