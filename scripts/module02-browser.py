"""Static JSX snapshots, local images and direct MP4 decode; not the live Next.js app."""
from pathlib import Path
import json, shutil, sys, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=root/'docs/screenshots/module02';out.mkdir(parents=True,exist_ok=True);evidence=root/'docs/evidence/module02';evidence.mkdir(exist_ok=True,parents=True)
s=Path(sys.argv[1]).read_text();decoder=json.JSONDecoder();pages=decoder.raw_decode(s[s.index('const PAGES=')+12:])[0];css=s.split('<style>',1)[1].split('</style>',1)[0]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
srv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root/'public')));threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}'
def fixture(route,w):
 soup=BeautifulSoup(pages[route],'html.parser');omitted=[]
 for el in soup.select('script,source'):el.decompose()
 for el in soup.select('img'):
  src=el.get('src','');el.attrs.pop('srcset',None);el.attrs.pop('loading',None)
  if w<768 and src=='/images/ai-generated/hero/hero-pharma-3d.webp':src='/images/ai-generated/hero/hero-pharma-3d-mobile.webp'
  if w<768 and 'facility-poster' in el.get('class',[]):src=src.replace('.webp','-768.webp')
  if src.startswith('/') and (root/'public'/src.lstrip('/')).is_file():el['src']=origin+src
  else:omitted.append(src);el.attrs.pop('src',None)
 for el in soup.select('video'):el.attrs.pop('poster',None)
 return '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div class="preview-notice">Offline source snapshot · not live Next.js</div>'+str(soup)+'</body></html>',omitted
results=[];errors=[];videos=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
  page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');page.set_default_timeout(7000);page.on('pageerror',lambda e:errors.append(str(e)))
  routes=['/']+[k for k in pages if k in ['/services','/third-party-pharma-manufacturing-in-india','/pharma-contract-manufacturing-in-india','/private-label-pharmaceutical-manufacturing-in-india','/pharma-exports-from-india','/pcd-pharma-franchise-in-india']]
  for route in routes:
   for w in [375,390,768,1024,1440,1920]:
    page.set_viewport_size({'width':w,'height':844 if w<768 else 900});markup,omitted=fixture(route,w);page.set_content(markup,wait_until='domcontentloaded',timeout=12000);page.evaluate('Promise.all(Array.from(document.images,i=>i.decode().catch(()=>{})))');page.evaluate('window.scrollTo(0,0)')
    row=page.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>i.hasAttribute('src')&&!i.naturalWidth).length,missingAlt:[...document.images].filter(i=>!i.hasAttribute('alt')).length})''');row.update(route=route,omittedRemoteOrUnembedded=omitted);row['pass']=row['scrollWidth']<=w and not row['broken'] and not row['missingAlt'];results.append(row)
    if route in ['/','/pharma-contract-manufacturing-in-india'] and w in [390,1440]:page.screenshot(path=str(out/f'{route.strip("/") or "home"}-{w}.png'),timeout=10000)
    if route=='/' and w==1440:page.locator('.ai-campaign').scroll_into_view_if_needed();page.screenshot(path=str(out/'campaign-1440.png'),timeout=10000)
    print(route,w,row['pass'],flush=True)
    (evidence/'browser-results.json').write_text(json.dumps({'layouts':results,'pageErrors':errors,'videos':videos},indent=2))
  for filename,width in [('facility-story.mp4',1920),('facility-hero.mp4',1280),('facility-mobile.mp4',640)]:
   try:
    page.goto(origin+'/videos/'+filename,wait_until='domcontentloaded',timeout=10000);page.wait_for_function('document.querySelector("video")?.readyState>=2',timeout=12000);v=page.locator('video');v.evaluate('v=>{v.muted=true;return v.play()}');page.wait_for_function('document.querySelector("video")?.currentTime>0.1',timeout=10000);data=v.evaluate('v=>({width:v.videoWidth,height:v.videoHeight,duration:v.duration,currentTime:v.currentTime})');data.update(file=filename,passed=data['width']==width and data['currentTime']>0.1);v.evaluate('v=>v.pause()');videos.append(data)
   except Exception as e:videos.append({'file':filename,'passed':False,'reason':str(e)[:500]})
   print(videos[-1],flush=True)
  b.close()
finally:
 srv.shutdown();(evidence/'browser-results.json').write_text(json.dumps({'layouts':results,'pageErrors':errors,'videos':videos,'scope':'Static source layouts and direct MP4 decode only, not running Next.js'},indent=2))
