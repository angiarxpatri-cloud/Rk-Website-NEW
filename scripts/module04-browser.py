"""Offline source snapshots, not live Next.js."""
from pathlib import Path
import sys,json,shutil,base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
out=root/'docs/screenshots/module04';ev=root/'docs/evidence/module04';out.mkdir(exist_ok=True,parents=True);ev.mkdir(exist_ok=True,parents=True)
results=[];checks=[];errors=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(reduced_motion='reduce');page.set_default_timeout(5000);page.on('pageerror',lambda e:errors.append(str(e)))
  for w in [390,1440]:
   page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(oldpages,oldcss,oldidx,'/'),wait_until='domcontentloaded');page.screenshot(path=str(out/f'before-{w}.png'),timeout=10000)
  for w in [375,390,768,1024,1440,1920,2560]:
   page.set_viewport_size({'width':w,'height':844 if w<768 else 900});page.set_content(fixture(pages,css,idx,'/'),wait_until='domcontentloaded');r=page.evaluate('''()=>{const h=document.querySelector('.flagship-hero'),a=h.querySelector('.flagship-aperture'),img=a.querySelector('img'),head=h.querySelector('h1'),links=[...h.querySelectorAll('.actions a')];const bounds=e=>{let r=e.getBoundingClientRect();return [r.x,r.y,r.right,r.bottom,r.width,r.height]};return {width:innerWidth,scroll:document.documentElement.scrollWidth,stage:bounds(a),headline:bounds(head),imageDecoded:img.naturalWidth>0,objectFit:getComputedStyle(img).objectFit,copyWidth:head.scrollWidth,copyClient:head.clientWidth,cta:links.map(bounds),links:links.map(x=>x.getAttribute('href'))}}''');r['passed']=r['scroll']<=w and r['imageDecoded'] and r['objectFit']=='contain' and r['copyWidth']<=r['copyClient']+2 and abs(r['stage'][4]/r['stage'][5]-16/9)<.025 and all(a[0]>=-1 and a[2]<=w+1 for a in r['cta']) and r['links']==['/products','/manufacturing'];results.append(r);print(w,r['passed'],flush=True);page.screenshot(path=str(out/f'after-{w}.png'),timeout=10000)
  for name,passed in [('One H1',page.locator('h1').count()==1),('Film and 3D anchors',page.locator('#corporate-film').count()==1 and page.locator('#scientific-visualization').count()==1),('One vial viewer',page.locator('[data-science-kind="vial"]').count()==1),('Deferred video',page.locator('.facility-background').get_attribute('src') is None),('Mute loop inline flags',page.locator('.facility-background').evaluate('v=>v.muted&&v.loop&&v.playsInline'))]:checks.append({'name':name,'passed':passed})
  for filename in ['facility-mobile.mp4','facility-hero.mp4','facility-story.mp4']:
   page.set_content('<video muted loop playsinline controls></video>');data=base64.b64encode((root/'public/videos'/filename).read_bytes()).decode();r=page.evaluate('''async data=>{const v=document.querySelector('video');v.src='data:video/mp4;base64,'+data;try{await v.play();await new Promise(r=>setTimeout(r,350));const ok=!v.paused&&v.currentTime>0&&v.videoWidth>0;v.pause();return {ok,paused:v.paused,width:v.videoWidth,height:v.videoHeight,duration:v.duration}}catch(e){return {ok:false,error:String(e)}}}''',data);checks.append({'name':filename,'passed':bool(r.get('ok') and r.get('paused')),'details':r});print(filename,r,flush=True)
  b.close()
finally:
 (ev/'browser-results.json').write_text(json.dumps({'layouts':results,'checks':checks,'pageErrors':errors,'scope':'Offline static source markup and standalone native media playback; no live React, GSAP, CMS, WebGL'},indent=2))
