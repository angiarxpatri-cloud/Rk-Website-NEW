// Validate the current deployed local library and the last rendered-reference audit.
// No MongoDB, no network, no file modifications. Run media:audit against a fresh source preview first.
import {readFileSync,readdirSync} from 'node:fs';
import {join,relative,resolve,sep} from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {RESERVED_AI_HASHES,RETIRED_STILL_HASHES} from '../src/media-fingerprints.mjs';
import {retiredFilmImage} from '../src/media-policy.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));const publicRoot=join(root,'public');
const json=p=>JSON.parse(readFileSync(join(root,p),'utf8'));
const manifest=json('docs/media-asset-manifest.json'), audit=json('docs/module02-media-audit.json');
const errors=[],seenPaths=new Set(),seenHashes=new Map(),familyPlacement=new Map();
const imageExt=/\.(?:png|jpe?g|webp|avif|svg|gif|ico)$/i;
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(join(dir,x.name)):[join(dir,x.name)]);}
for(const r of manifest.assets){
 if(typeof r.path!=='string'||!r.path.startsWith('/')||r.path.includes('..')||r.path.includes('\\')){errors.push('Invalid manifest path');continue;}
 const p=resolve(publicRoot,'.'+r.path);if(!p.startsWith(publicRoot+sep)){errors.push('Path escape: '+r.path);continue;}
 if(seenPaths.has(r.path))errors.push('Duplicate registry path: '+r.path);seenPaths.add(r.path);
 let b;try{b=readFileSync(p)}catch{errors.push('Missing file: '+r.path);continue;}
 const h=createHash('sha256').update(b).digest('hex');if(h!==r.sha256||b.length!==r.bytes)errors.push('Asset bytes changed: '+r.path);
 if(seenHashes.has(h))errors.push('Duplicate content: '+seenHashes.get(h)+' / '+r.path);seenHashes.set(h,r.path);
 if(retiredFilmImage(r.path)||RETIRED_STILL_HASHES.includes(h))errors.push('Retired still: '+r.path);
 if(r.path.startsWith('/images/ai-generated/')){
  if(!r.aiGenerated||!r.placementId||RESERVED_AI_HASHES[h]!==r.intendedPlacement)errors.push('Unregistered/incorrect generated placement: '+r.path);
  const family=r.desktopVariant,placement=r.placementId;if(familyPlacement.has(family)&&familyPlacement.get(family)!==placement)errors.push('Conflicting assignment: '+family);familyPlacement.set(family,placement);
 }
}
for(const file of walk(publicRoot).filter(p=>imageExt.test(p))){const url='/'+relative(publicRoot,file).split(sep).join('/');if(!seenPaths.has(url))errors.push('Unregistered public image: '+url);}
for(const key of ['aiPlacementViolations','retiredPathReferences','retiredHashMatches','missingLocalSnapshotReferences','missingLiteralSourceReferences','unregisteredGeneratedAssets','missingAssignedFamilies','exactDuplicateHashes']){if(!Array.isArray(audit[key])||audit[key].length)errors.push('Audit gate: '+key);}
console.log(JSON.stringify({registered:seenPaths.size,generatedFamilies:familyPlacement.size,retiredFingerprints:RETIRED_STILL_HASHES.length,reservedFingerprints:Object.keys(RESERVED_AI_HASHES).length,legacyReusedFamilies:audit.legacyReusedFamilies.length,perceptualReviewCandidates:audit.perceptualReviewCandidates,errors,scope:'Local files and last static snapshot only; no live CMS or dynamic state verification'},null,2));process.exitCode=errors.length?1:0;
