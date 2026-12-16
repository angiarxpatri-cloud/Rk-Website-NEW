// Run before the original site is replaced. Archive only reviewed, authorized asset references.
// Output is staging data; no automatic public catalog update.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const manifest=JSON.parse(await readFile('docs/media-inventory.json','utf8'));
const results=[];const origin='https://rklifecare.com';
for(const item of manifest.sources){
 if(item.reason){results.push({...item,result:'SKIPPED_REVIEW'});continue;}
 try{const u=new URL(item.url);if(u.origin!==origin)throw Error('Unexpected origin');const res=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(20000)});if(!res.ok)throw Error('HTTP '+res.status);const mime=res.headers.get('content-type')?.split(';')[0];if(!['image/png','image/jpeg','image/webp','image/avif','application/pdf'].includes(mime))throw Error('Unexpected media type '+mime);const bytes=Buffer.from(await res.arrayBuffer());if(bytes.length>30*1024*1024||!bytes.length)throw Error('Unsupported file size');const folder=path.join('migration-review','media',item.category);await mkdir(folder,{recursive:true});const filename=createHash('sha256').update(bytes).digest('hex').slice(0,12)+'-'+path.basename(u.pathname).replace(/[^a-zA-Z0-9._-]/g,'_');await writeFile(path.join(folder,filename),bytes);results.push({...item,result:'ARCHIVED_FOR_REVIEW',file:path.join(folder,filename),bytes:bytes.length});}catch(e){results.push({...item,result:'FAILED',error:String(e)});}
}
await mkdir('migration-review',{recursive:true});await writeFile('migration-review/media-results.json',JSON.stringify(results,null,2));console.log('Archived:',results.filter(r=>r.result==='ARCHIVED_FOR_REVIEW').length,'of',results.length);
