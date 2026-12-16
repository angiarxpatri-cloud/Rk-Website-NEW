"""Read-only asset audit. Requires Pillow and beautifulsoup4; no network or database access.
Usage: python scripts/module02-media-audit.py /path/to/offline-preview.html
Optional --baseline captures V20 duplicate placements; --retired-backup hashes a local backup ZIP.
"""
from pathlib import Path
from collections import defaultdict
from urllib.parse import unquote,urlsplit
from PIL import Image
from bs4 import BeautifulSoup
import hashlib,json,re,argparse,zipfile,itertools
ROOT=Path(__file__).resolve().parents[1]; DOC=ROOT/'docs'; PUBLIC=ROOT/'public'
parser=argparse.ArgumentParser();parser.add_argument('preview');parser.add_argument('--baseline');parser.add_argument('--retired-backup');args=parser.parse_args()
sha=lambda b:hashlib.sha256(b).hexdigest()
image_ext={'.webp','.avif','.jpg','.jpeg','.png','.svg','.gif','.ico'}
def pathonly(value):
 try:
  s=urlsplit(value).path
  for _ in range(4):s=unquote(s)
  return s.replace('\\','/')
 except ValueError:return value

def retired(value):return bool(re.search(r'(?:^|/)images/facility(?:/|$)|(?:^|/)images/posters/facility-(?:hero|film)(?:-[a-z0-9-]+)?\.(?:webp|png|jpe?g|avif)$',pathonly(value),re.I))
def family(path):return re.sub(r'-(?:480|768|960|mobile)(?=\.[^.]+$)','',path)
assignments={
 '/images/ai-generated/hero/hero-pharma-3d.webp':('/','scientific-campaign','AI-generated glass vial and abstract molecular advertising composition'),
 '/images/ai-generated/products/human-pharmaceuticals.webp':('/','portfolio','AI-generated conceptual unbranded glass injection containers'),
 '/images/ai-generated/posters/corporate-film-poster.webp':('/','corporate-film','AI-generated conceptual film cover, not facility photography'),
 '/images/ai-generated/posters/homepage-video-cover.webp':('/','facility-hero','AI-generated conceptual cleanroom with unbranded vials, not the company factory')}

def snapshot(path):
 s=Path(path).read_text(encoding='utf8'); pages=json.JSONDecoder().raw_decode(s[s.index('const PAGES=')+12:])[0]
 refs=defaultdict(list); invalid=[]; remote=set()
 for route,markup in pages.items():
  soup=BeautifulSoup(markup,'html.parser')
  for tag in soup.select('img[src],video[poster],source[srcset]'):
   src=tag.get('src') or tag.get('poster') or tag.get('srcset')
   if not src:continue
   vals=[src] if tag.name!='source' else [v.strip().split()[0] for v in src.split(',') if v.strip()]
   if tag.get('srcset') and tag.name=='img':vals += [v.strip().split()[0] for v in tag['srcset'].split(',') if v.strip()]
   section=tag.find_parent('section');section_id=(section.get('id') or ('facility-hero' if 'facility-hero' in section.get('class',[]) else ' '.join(section.get('class',[])))) if section else ('header' if tag.find_parent('header') else 'footer' if tag.find_parent('footer') else 'main')
   for val in vals:
    p=pathonly(val)
    if retired(val):invalid.append({'route':route,'reference':val})
    if val.startswith(('https://','http://')):remote.add(val);continue
    if not p.startswith('/'):continue
    usage={'route':route,'section':section_id,'element':tag.name,'alt':tag.get('alt',''),'dialog':bool(tag.find_parent('dialog'))}
    if usage not in refs[p]:refs[p].append(usage)
 return pages,refs,invalid,remote
pages,refs,invalid,remote=snapshot(args.preview)
source_refs=defaultdict(list);source_retired=[];source_missing=[]
for area in ['app','components','content','src']:
 for p in (ROOT/area).rglob('*'):
  if p.suffix not in {'.ts','.tsx','.css','.mjs','.json'} or not p.is_file():continue
  text=p.read_text(encoding='utf8'); rel=p.relative_to(ROOT).as_posix()
  if rel=='src/media-policy.mjs':continue
  for val in set(re.findall(r'(?:(?:https?://[^\s\"\'<>]+)?/(?:images|visuals|brand|3d)/[^\s\"\'<>`{}(),;]+\.(?:webp|avif|png|jpg|jpeg|svg)|/(?:vial|globe)\.svg)',text,re.I)):
   if retired(val):source_retired.append({'file':rel,'reference':val})
   if val.startswith('/'):
    source_refs[val].append(rel)
    if not (PUBLIC/val.lstrip('/')).is_file():source_missing.append({'file':rel,'reference':val})
records=[];hashes=defaultdict(list);perceptual={};retired_hashes={}
retired_file=DOC/'retired-video-still-hashes.json'
if args.retired_backup:
 with zipfile.ZipFile(args.retired_backup) as z:
  retired_hashes={sha(z.read(n)):n for n in z.namelist() if Path(n).suffix.lower() in image_ext}
 retired_file.write_text(json.dumps(retired_hashes,indent=2))
elif retired_file.exists():retired_hashes=json.loads(retired_file.read_text())
for p in sorted(PUBLIC.rglob('*')):
 if not p.is_file() or p.suffix.lower() not in image_ext:continue
 url='/'+p.relative_to(PUBLIC).as_posix();b=p.read_bytes();h=sha(b);fam=family(url);assignment=assignments.get(fam);generated=url.startswith('/images/ai-generated/');used=refs.get(url,[]);family_used=[v for path,us in refs.items() if family(path)==fam for v in us];width=height=None;ph=None
 try:
  with Image.open(p) as im:
   width,height=im.size;g=im.convert('L').resize((9,8),Image.Resampling.LANCZOS);pix=list(g.getdata());ph=sum((pix[y*9+x]>pix[y*9+x+1])<<(y*8+x) for y in range(8) for x in range(8))
 except Exception:
  if p.suffix=='.svg':
   m=re.search(r'viewBox=[\"\']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)',b.decode(errors='ignore'));width,height=(float(m[1]),float(m[2])) if m else (None,None)
 classification='AI-generated conceptual' if generated else 'Company-supplied original logo' if url.startswith('/brand/') else 'Geographic texture / conceptual illustration' if url.startswith('/3d/') else 'Existing procedural conceptual artwork'
 alt=assignment[2] if assignment else next((v['alt'] for v in family_used if v['alt']),None)
 rec={'id':sha(url.encode())[:16],'filename':p.name,'path':url,'sourceClassification':classification,'aiGenerated':generated,'source':('OpenAI image generation, Module 01' if 'homepage-video-cover' in url else 'OpenAI image generation, V20') if generated else 'Existing V20 project; see earlier media inventory','generationDescription':assignment[2] if assignment else None,'intendedPage':assignment[0] if assignment else None,'intendedSection':assignment[1] if assignment else None,'intendedPlacement':assignment[1] if assignment else 'Legacy/exempt or awaiting Module 02 assignment','width':width,'height':height,'bytes':len(b),'altText':alt,'desktopVariant':fam,'mobileVariants':[str('/'+q.relative_to(PUBLIC).as_posix()) for q in p.parent.glob(Path(fam).stem+'-*.webp') if '-mobile' in q.stem or '-768' in q.stem],'sha256':h,'visualHash':f'{ph:016x}' if ph is not None else None,'usageStatus':'snapshot referenced' if used else 'source referenced' if source_refs.get(url) else 'responsive or fallback candidate' if family_used else 'not observed; review before removal','usage':used,'sourceReferences':source_refs.get(url,[]),'license':'Generated conceptual asset; company review before publication' if generated else 'Company-supplied branding' if '/brand/' in url else 'See prior asset inventory; provenance review pending' }
 rec.update({'generationStatus':'previously generated' if generated else 'not AI-generated','placementId':f'{assignment[0]}::{assignment[1]}' if assignment else None,'assignedComponent':{'scientific-campaign':'Home / EditorialImage','portfolio':'Home / EditorialImage','corporate-film':'CorporateFilm','facility-hero':'FacilityHero'}.get(assignment[1]) if assignment else None,'optimizationStatus':'WebP responsive family' if generated else 'existing asset','integrationStatus':'observed in static snapshot' if used else 'not observed directly','visualVerificationStatus':'source snapshot reference only; live runtime unverified'});records.append(rec);hashes[h].append(url)
 if ph is not None and url==fam and (width or 0)>600:perceptual[url]=ph
missing=sorted(p for p in refs if not (PUBLIC/p.lstrip('/')).is_file())
# A dialog opened from an image is the same intended placement as its trigger.
# Section identity is deliberately not inferred for new assets without an explicit assignment.
usage_families=defaultdict(set)
for p,us in refs.items():
 if p.startswith('/images/ai-generated/'):
  for v in us:usage_families[family(p)].add((v['route'],v['section']))
violations=[]
for fam,places in sorted(usage_families.items()):
 expected=assignments.get(fam)
 if not expected or places!={(expected[0],expected[1])}:violations.append({'family':fam,'expected':expected[:2] if expected else None,'observed':sorted(places)})
legacy=defaultdict(set)
for p,us in refs.items():
 if p.startswith('/visuals/'):
  for v in us:legacy[family(p)].add((v['route'],v['section']))
near=[{'a':a,'b':b,'distance':(ha^hb).bit_count()} for (a,ha),(b,hb) in itertools.combinations(perceptual.items(),2) if (ha^hb).bit_count()<=5]
unregistered=[r['path'] for r in records if r['aiGenerated'] and family(r['path']) not in assignments]
missing_assignments=[p for p in assignments if p not in usage_families or not (PUBLIC/p.lstrip('/')).is_file()]
report={'unregisteredGeneratedAssets':unregistered,'missingAssignedFamilies':missing_assignments,'snapshotRouteCount':len(pages),'imageFiles':len(records),'aiFiles':sum(r['aiGenerated'] for r in records),'aiFamilies':{k:sorted(v) for k,v in usage_families.items()},'aiPlacementViolations':violations,'exactDuplicateHashes':[{ 'sha256':h,'files':p} for h,p in hashes.items() if len(p)>1],'perceptualReviewCandidates':near,'legacyReusedFamilies':[{ 'family':k,'placementCount':len(v),'placements':sorted(v)} for k,v in legacy.items() if len(v)>1],'retiredPathReferences':invalid+source_retired,'retiredHashMatches':[r['path'] for r in records if r['sha256'] in retired_hashes],'retiredHashesTracked':len(retired_hashes),'missingLocalSnapshotReferences':missing,'missingLiteralSourceReferences':source_missing,'externalSnapshotReferences':sorted(remote),'unobservedAssets':[r['path'] for r in records if r['usageStatus'].startswith('not observed')],'lowResolutionMasters':[r['path'] for r in records if r['path']==family(r['path']) and r['aiGenerated'] and (r['width'] or 0)<1200],'limits':['Source snapshots omit remote original imagery and live database content; conditional menu and gallery states require runtime tests.','dHash is a review heuristic, not reliable crop detection.','Unknown CMS media IDs and re-encoded copies need authenticated audit; no DB records changed.']}
if args.baseline:
 _,br,bi,_=snapshot(args.baseline);bf=defaultdict(set)
 for p,us in br.items():
  if p.startswith('/images/ai-generated/'):
   for v in us:bf[family(p)].add((v['route'],v['section']))
 report['baselineAiPlacements']={k:sorted(v) for k,v in bf.items()}
(DOC/'media-asset-manifest.json').write_text(json.dumps({'schemaVersion':2,'assets':records},indent=2),encoding='utf8')
(DOC/'module02-media-audit.json').write_text(json.dumps(report,indent=2),encoding='utf8')
print(json.dumps({k:report[k] for k in ['snapshotRouteCount','imageFiles','aiFiles','aiFamilies','aiPlacementViolations','retiredPathReferences','retiredHashMatches','retiredHashesTracked','missingLocalSnapshotReferences','missingLiteralSourceReferences']},indent=2))
raise SystemExit(1 if violations or invalid or source_retired or report['retiredHashMatches'] or missing or source_missing or unregistered or missing_assignments or report['exactDuplicateHashes'] else 0)
