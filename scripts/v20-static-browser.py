from pathlib import Path
import json, re, shutil
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parents[1];out=r/'docs/screenshots/v20';out.mkdir(parents=True,exist_ok=True)
import sys
s=Path(sys.argv[1]).read_text(); dec=json.JSONDecoder(); pages=dec.raw_decode(s[s.index('const PAGES=')+12:])[0]; assets=dec.raw_decode(s[s.index('ASSETS=')+7:])[0]; css=s.split('<style>',1)[1].split('</style>',1)[0]
print('routes',len(pages),flush=True)
def fixture(route,w):
 soup=BeautifulSoup(pages[route],'html.parser')
 for el in soup.select('script,source'):el.decompose()
 for el in soup.select('img'):
  src=el.get('src',''); el.attrs.pop('srcset',None);el.attrs.pop('loading',None)
  if w<768 and src=='/images/ai-generated/hero/hero-pharma-3d.webp':src='/images/ai-generated/hero/hero-pharma-3d-mobile.webp'
  if w<768 and 'facility-poster' in el.get('class',[]):src='/images/ai-generated/posters/corporate-film-poster-768.webp'
  if src in assets:el['src']=assets[src]
  else:el.attrs.pop('src',None)
 for el in soup.select('video'):el.attrs.pop('poster',None)
 return '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div class="preview-notice">Offline static source snapshot · playback and live application not verified</div>'+str(soup)+'</body></html>'
report=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'],headless=True,timeout=7000)
 pg=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');pg.set_default_timeout(5000)
 for route,w,name in [('/',1440,'desktop'),('/',390,'mobile'),('/products',390,'products-mobile'),('/manufacturing',1440,'manufacturing')]:
  pg.set_viewport_size({'width':w,'height':900 if w>767 else 844});pg.set_content(fixture(route,w),wait_until='domcontentloaded',timeout=6000)
  pg.screenshot(path=str(out/(name+'.png')),timeout=6000)
  x=pg.evaluate('''()=>({scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth,decoded:Array.from(document.images).filter(i=>i.complete&&i.naturalWidth>0).length,broken:Array.from(document.images).filter(i=>i.src&&i.complete&&!i.naturalWidth).length})''');x.update(route=route);report.append(x);print(name,x,flush=True)
  if route=='/' and w==1440:
   pg.locator('.ai-campaign').scroll_into_view_if_needed();pg.screenshot(path=str(out/'scientific-campaign.png'),timeout=6000)
 b.close()
(r/'docs/v20-static-browser-results.json').write_text(json.dumps(report,indent=2))
