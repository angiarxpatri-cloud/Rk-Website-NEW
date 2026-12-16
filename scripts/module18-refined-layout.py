"""Offline source fixture audit; no live Next.js or database."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys,shutil,base64,re,mimetypes
root=Path(__file__).resolve().parents[1];out=root/'docs/screenshots/module18-refined';ev=root/'docs/evidence/module18-refined';out.mkdir(parents=True,exist_ok=True);ev.mkdir(parents=True,exist_ok=True)
phase=sys.argv[1];s=Path(sys.argv[2]).read_text();pages=json.JSONDecoder().raw_decode(s[s.index('const PAGES=')+12:])[0];css=s.split('<style>',1)[1].split('</style>',1)[0]
widths=[320,360,375,390,393,412,430,480,600,768,820,834,1024,1280,1366,1440,1920,2560,3840];majors=['/','/about-us','/products','/manufacturing','/infrastructure','/services','/quality-assurance','/quality-control','/certificate','/global-presence','/blog','/news','/contact-us','/business-enquiry','/request-a-quote',next(k for k in pages if k.startswith('/product/')),next(k for k in pages if k.startswith('/blog/') and '/category/' not in k)];images={};rows=[];errors=[];shots=[];admin=[]
def fixture(route):
 def replace(m):
  src=m.group(1);f=root/'public'/src.lstrip('/')
  if not f.is_file():return m.group(0)
  if src not in images:images[src]='data:'+(mimetypes.guess_type(f)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(f.read_bytes()).decode()
  return 'src="'+images[src]+'"'
 html=re.sub(r'<source\b[^>]*>|\s(?:srcset|poster)="[^"]*"','',pages[route]);html=re.sub(r'src="(/[^" ]+)"',replace,html)
 return '<!doctype html><html lang=en><meta name=viewport content="width=device-width,initial-scale=1"><style>'+css+'</style><body>'+html+'</body></html>'
def measure(pg):return pg.evaluate('''()=>{const h=document.querySelector('main h1'),nav=document.querySelector('.luxury-header .nav');return {width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,heading:!!h&&h.getClientRects().length>0,headingOverflow:!!h&&h.scrollWidth>h.clientWidth+2,navOverflow:!!nav&&nav.scrollWidth>nav.clientWidth+2,broken:[...document.querySelectorAll('img[src^="data:"]')].filter(e=>e.complete&&!e.naturalWidth).length,overflowElements:[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+3&&getComputedStyle(e).position!=='absolute'}).slice(0,5).map(e=>e.tagName+'.'+String(e.className).slice(0,100))}}''')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);pg=b.new_page(reduced_motion='reduce');pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_default_timeout(5000)
 for route in pages:
  pg.set_content(fixture(route),wait_until='domcontentloaded',timeout=20000)
  ws=widths if route in majors and phase=='after' else [320,390,834,1440,3840]
  sizes=[(w,568 if w==320 else 844 if w<600 else 1024 if w<=834 else 768 if w<=1366 else 900 if w<=1440 else 1080 if w<=1920 else 1440 if w<=2560 else 2160) for w in ws]
  if route in majors and phase=='after':sizes += [(844,390),(1024,768),(1194,834)]
  for w,h in sizes:
   pg.set_viewport_size({'width':w,'height':h});r=measure(pg);r.update(route=route,passed=r['scrollWidth']<=w+1 and r['heading'] and not r['headingOverflow'] and not r['navOverflow'] and not r['broken']);rows.append(r)
   if route in majors and w in ([390,834,1440] if phase=='after' else [390,1440]):
    name=phase+'-'+(route.strip('/').replace('/','-') or 'home')+f'-{w}.png';pg.screenshot(path=str(out/name));shots.append(dict(route=route,width=w,height=h,file=name))
  print(phase,route,sum(x['passed'] for x in rows if x['route']==route),len(sizes),flush=True)
 for file in sys.argv[3:]:
  pg.set_content(Path(file).read_text(),wait_until='domcontentloaded')
  for w in [320,390,834,1024,1440,3840]:
   pg.set_viewport_size({'width':w,'height':844});r=pg.evaluate('''()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,tableContained:[...document.querySelectorAll('.ad-table-scroll')].every(e=>e.getBoundingClientRect().right<=innerWidth+1)})''');r.update(fixture=Path(file).name,passed=r['scrollWidth']<=w+1 and r['tableContained']);admin.append(r)
   if w in [390,834,1440]:pg.screenshot(path=str(out/(phase+'-'+Path(file).stem+f'-{w}.png')))
 b.close()
result=dict(scope='Offline source JSX snapshots, Chromium viewport emulation; no live runtime or physical devices',phase=phase,layouts=rows,admin=admin,shots=shots,pageErrors=errors);(ev/(phase+'-browser.json')).write_text(json.dumps(result,indent=2));print('TOTAL',sum(r['passed'] for r in rows),len(rows),'admin',sum(r['passed'] for r in admin),len(admin),'errors',errors)
