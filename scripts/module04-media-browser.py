"""Exercise the actual offline preview media adapter, not hydrated Next.js."""
from pathlib import Path
import sys, json, shutil, base64
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
exec((root/'scripts/module03-browser.py').read_text().split('results=[];checks=[];errors=[]')[0],globals())
preview=Path(sys.argv[2]).read_text();adapter=preview[preview.index('const blobs={};'):preview.index('function assets(el)')]
# Only mobile media is needed; use the actual saved file with no added video screenshots.
media={'/videos/facility-mobile.mp4':base64.b64encode((root/'public/videos/facility-mobile.mp4').read_bytes()).decode()}
html=fixture(pages,css,idx,'/').replace('</body>','<script>const mount=document.querySelector(".rk-public"),MEDIA='+json.dumps(media)+',previewScience=null;'+adapter+';bindVideo();</script></body>')
checks=[];errors=[]
def check(name,v):checks.append({'name':name,'passed':bool(v)});print(name,v,flush=True)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce');page.set_default_timeout(7000);page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html,wait_until='domcontentloaded',timeout=15000);page.wait_for_timeout(250)
  v=page.locator('.facility-background');button=page.locator('.facility-video-toggle');check('Reduced-motion poster first',v.get_attribute('src') is None and v.evaluate('v=>v.paused'));button.click();page.wait_for_function('!document.querySelector(".facility-background").paused');check('Manual play decodes video',v.evaluate('v=>v.videoWidth>0&&v.muted&&v.loop&&v.playsInline'));page.wait_for_timeout(250);page.screenshot(path=str(root/'docs/screenshots/module04/playing-390.png'));button.click();check('Pause button',v.evaluate('v=>v.paused'));button.click();page.wait_for_function('!document.querySelector(".facility-background").paused');check('Resume button',not v.evaluate('v=>v.paused'));page.locator('[aria-label="Open menu"]').click();page.wait_for_function('document.querySelector(".facility-background").paused');check('Mobile dialog suspends video',v.evaluate('v=>v.paused'));page.locator('[aria-label="Close menu"]').click();page.wait_for_function('!document.querySelector(".facility-background").paused');check('Dialog close resumes permitted video',not v.evaluate('v=>v.paused'));page.evaluate('window.scrollTo(0,document.getElementById("scientific-visualization").offsetTop)');page.wait_for_function('document.querySelector(".facility-background").paused');check('Out-of-viewport suspension',v.evaluate('v=>v.paused'));b.close()
finally:
 (root/'docs/evidence/module04/media-browser-results.json').write_text(json.dumps({'checks':checks,'pageErrors':errors,'scope':'Actual offline preview media adapter and native Chromium video; live React effects unverified'},indent=2))
