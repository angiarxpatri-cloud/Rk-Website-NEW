"""Standalone native video test and admin source fixture layouts, no real CMS."""
import json,base64,shutil,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];ev=root/'docs/evidence/module08';out=root/'docs/screenshots/module08';res=[];errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
 page=b.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(5000)
 page.set_content('<video controls playsinline preload="none"></video>');video=base64.b64encode((root/'public/videos/facility-story.mp4').read_bytes()).decode()
 r=page.evaluate('''async s=>{const v=document.querySelector('video');v.src='data:video/mp4;base64,'+s;await v.play();await new Promise(r=>setTimeout(r,350));const played=v.currentTime>0&&!v.paused;v.pause();return {played,paused:v.paused,width:v.videoWidth,height:v.videoHeight,duration:v.duration,muted:v.muted}}''',video);r.update(name='Original film native playback',passed=r['played'] and r['paused'] and r['width']==1920 and r['height']==1080);res.append(r)
 for name,f in zip(['list','editor'],sys.argv[1:]):
  for w in [390,1440]:
   page.set_viewport_size({'width':w,'height':900});page.set_content(Path(f).read_text(),wait_until='domcontentloaded');r=page.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,title:document.querySelector('main h1')?.textContent})''');r.update(name='admin '+name,passed=r['scrollWidth']<=w and 'Manufacturing' in (r['title'] or ''));res.append(r);page.screenshot(path=str(out/f'admin-{name}-{w}.png'),full_page=name=='editor',timeout=15000)
 b.close()
(ev/'media-admin-results.json').write_text(json.dumps({'checks':res,'pageErrors':errors,'scope':'Native video element and source-rendered admin fixtures only'},indent=2));print(json.dumps(res,indent=2));print('page errors',errors)
