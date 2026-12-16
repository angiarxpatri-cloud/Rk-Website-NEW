"""Browser checks of offline source JSX snapshots, NOT the running Next.js app."""
import json, sys, shutil
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; out=root/'docs/screenshots/module01';out.mkdir(parents=True,exist_ok=True)
def load(p):
 s=Path(p).read_text(); d=json.JSONDecoder();return d.raw_decode(s[s.index('const PAGES=')+12:])[0],d.raw_decode(s[s.index('ASSETS=')+7:])[0],s.split('<style>',1)[1].split('</style>',1)[0]
def fixture(pages,assets,css,route,w):
 soup=BeautifulSoup(pages[route],'html.parser'); missing=[]
 for el in soup.select('script,source'):el.decompose()
 for el in soup.select('img'):
  src=el.get('src','');el.attrs.pop('srcset',None);el.attrs.pop('loading',None)
  if w<768 and src=='/images/ai-generated/hero/hero-pharma-3d.webp':src='/images/ai-generated/hero/hero-pharma-3d-mobile.webp'
  if w<768 and 'facility-poster' in el.get('class',[]):src=src.replace('.webp','-768.webp')
  if src in assets:el['src']=assets[src]
  else:missing.append(src);el.attrs.pop('src',None)
 for el in soup.select('video'):el.attrs.pop('poster',None)
 return '<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body><div class="preview-notice">Offline source snapshot · not live Next.js</div>'+str(soup)+'</body></html>',missing
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'],headless=True,timeout=12000)
 pg=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce');pg.set_default_timeout(7000)
 for phase,path in [('before',sys.argv[1]),('after',sys.argv[2])]:
  pages,assets,css=load(path); product=next(k for k in pages if k.startswith('/product/'))
  routes=['/','/products',product,'/manufacturing','/about-us','/services','/contact-us','/certificate','/blog','/infrastructure','/our-locations']
  for route in routes:
   if route not in pages:continue
   for w in (390,1440):
    pg.set_viewport_size({'width':w,'height':900 if w>767 else 844});markup,missing=fixture(pages,assets,css,route,w);pg.set_content(markup,wait_until='domcontentloaded',timeout=12000)
    pg.evaluate('Promise.all(Array.from(document.images, i=>i.decode().catch(()=>{})))');pg.evaluate("window.scrollTo(0,0)")
    name=f'{phase}-{route.strip("/").replace("/","-") or "home"}-{w}'
    pg.screenshot(path=str(out/(name+'.png')),timeout=12000)
    row=pg.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>i.hasAttribute('src')&&i.complete&&!i.naturalWidth).length,missingAlt:[...document.images].filter(i=>!i.hasAttribute('alt')).length,headings:document.querySelectorAll('main h1').length})''');row.update(phase=phase,route=route,unembedded=missing);results.append(row);print(name,row,flush=True)
    if route=='/' and w==1440:
     pg.locator('.ai-campaign').scroll_into_view_if_needed();pg.screenshot(path=str(out/(phase+'-campaign.png')),timeout=12000)
    (root/'docs/evidence/module01/browser-layout.json').write_text(json.dumps(results,indent=2))
 b.close()
