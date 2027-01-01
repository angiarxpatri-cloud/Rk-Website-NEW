// Read-only, isolated CMS inventory. Does not publish, migrate, delete or send any messages.
import {databaseConfig} from '../src/backend/config.mjs';
import {contentMediaWarning,CMS_IMAGE_FIELDS} from '../src/media-policy.mjs';
import {classifyMediaBytes} from '../src/security/media-placement.mjs';
import {readAsset} from '../src/security/media.mjs';
import {UUID} from '../src/security/policy.mjs';
import {productGallery} from '../src/product-policy.mjs';
let close;
try{
 const cfg=databaseConfig();if(!['test','staging'].includes(process.env.RK_ENV)||!/(?:_test|_staging)$/.test(cfg.name))throw Error('Only isolated test/staging supported.');
 const mod=await import('../src/cms/db.mjs');close=mod.close;const d=await mod.db();
 const rows=await d.collection('content').find({},{projection:{module:1,key:1,draft:1,published:1}}).limit(10001).maxTimeMS(10000).toArray();
 const media=await d.collection('media').find({},{projection:{id:1,size:1,mime:1}}).limit(10001).maxTimeMS(10000).toArray();
 if(rows.length>10000||media.length>10000)throw Error('Inventory exceeds safe limit.');
 const uses=new Map(),warnings=[],mediaIssues=[];const mediaIds=new Set(media.map(a=>a.id));
 for(const row of rows)for(const state of ['draft','published']){const v=row[state];if(!v)continue;const warning=contentMediaWarning(row.module,v);if(warning)warnings.push({module:row.module,key:row.key,state,warning});for(const [field,ref] of [...[...CMS_IMAGE_FIELDS,...(row.module==='certifications'?['url']:[])].map(f=>[f,v[f]]),...(row.module==='products'?productGallery(v.gallery).map(g=>['gallery',g]):[])]){if(typeof ref!=='string')continue;let p;try{p=new URL(ref,'https://rklifecare.com').pathname}catch{continue;}const id=p.startsWith('/api/media/')?p.slice(11):'';if(!UUID.test(id))continue;const use={module:row.module,key:row.key,state,field};if(!uses.has(id))uses.set(id,[]);uses.get(id).push(use);if(!mediaIds.has(id))mediaIssues.push({id,reason:'missing-media-record'});}}
 for(const asset of media){if(!['image/png','image/jpeg'].includes(asset.mime))continue;try{const file=await readAsset(process.env.CMS_MEDIA_DIR,asset.id,asset.size);const info=classifyMediaBytes(file);if(info.reason)mediaIssues.push({id:asset.id,reason:info.reason});}catch{mediaIssues.push({id:asset.id,reason:'file-unavailable'});}}
 console.log(JSON.stringify({records:rows.length,media:media.length,warnings,mediaIssues,duplicateAssignments:[...uses].map(([id,refs])=>({id,refs})).filter(x=>new Set(x.refs.map(r=>r.module+':'+r.key+':'+r.field)).size>1),unreferencedCandidates:media.filter(a=>!uses.has(a.id)).map(a=>a.id),scope:'test/staging only; unreferenced and duplicate items require review; no writes'},null,2));
 if(warnings.length||mediaIssues.length)process.exitCode=1;
}catch{console.error('CMS media review blocked: isolated configuration, MongoDB or storage unavailable. No records changed.');process.exitCode=1;}finally{if(close)await close().catch(()=>{});}
