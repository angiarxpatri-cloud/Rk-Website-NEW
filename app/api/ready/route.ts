import type {CmsValue} from '../../../src/cms/values';import {access,constants} from 'node:fs/promises';
import {db} from '../../../src/cms/db.mjs';
import {privateRoot} from '../../../src/security/media.mjs';
import {ready} from '../../../src/backend/readiness.mjs';
export const dynamic='force-dynamic';export const runtime='nodejs';
export async function GET(){
 const ok=await ready({enabled:process.env.CMS_ENABLED==='true',checkDatabase:async()=>{const d=await db();const r=await d.command({ping:1},{timeoutMS:3000});return r.ok===1},checkSeed:async()=>{const d=await db();const marker=await d.collection('config').findOne({_id:'seed' as CmsValue,completed:true},{projection:{_id:1},maxTimeMS:3000});const rows=await d.collection('content').countDocuments({module:{$in:['settings','homepage']},key:'main',published:{$type:'object'}},{limit:2,maxTimeMS:3000});return !!marker&&rows===2},checkStorage:async()=>{const dir=await privateRoot(process.env.CMS_MEDIA_DIR,true);await access(dir,constants.R_OK|constants.W_OK);return true}});
 return Response.json({status:ok?'ready':'unavailable'},{status:ok?200:503,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
}
