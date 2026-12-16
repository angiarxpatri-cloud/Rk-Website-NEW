from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil,sys,json
root=Path(__file__).resolve().parents[1];out=root/'docs/screenshots/v19';checks={};errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox']);pg=b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda e:errors.append(str(e)))
 for w in [320,390,768,820,1024]:
  pg.set_viewport_size({'width':w,'height':844});pg.set_content(Path(sys.argv[1]).read_text());checks[f'shell_{w}']=pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1');checks[f'table_{w}']=pg.locator('.ad-table-scroll').evaluate('e=>e.clientWidth<=innerWidth&&e.scrollWidth>=e.clientWidth');
  if w in [390,768]:pg.screenshot(path=str(out/f'admin-layout-{w}.png'))
  if w<1000:
   pg.get_by_role('button',name='Toggle navigation').click();checks[f'drawer_{w}']=pg.locator('.ad-mobile-drawer').is_visible();
   if w==390:pg.screenshot(path=str(out/'admin-drawer-390.png'))
   pg.keyboard.press('Escape');pg.wait_for_timeout(80);checks[f'close_{w}']=not pg.locator('.ad-mobile-drawer').is_visible() and pg.get_by_role('button',name='Toggle navigation').evaluate('e=>e===document.activeElement')
  pg.set_content(Path(sys.argv[2]).read_text());checks[f'login_{w}']=pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
  if w==390:pg.screenshot(path=str(out/'admin-login-390.png'))
 b.close()
r={'scope':'Offline source-derived admin layout fixture. Login and real MongoDB data deliberately unavailable.','checks':checks,'errors':errors};(root/'docs/v19-admin-fixture-results.json').write_text(json.dumps(r,indent=2));print(json.dumps(r,indent=2));sys.exit(0 if all(checks.values()) and not errors else 1)
