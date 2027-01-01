// Non-destructive smoke tests. Intentionally loopback only, no redirects followed, no authentication guessing.
import {existsSync,readFileSync} from 'node:fs';
function localOrigin(){if(process.env.SITE_URL)return process.env.SITE_URL;if(existsSync('.env.local')){const value=/^SITE_URL=(.*)$/m.exec(readFileSync('.env.local','utf8'))?.[1].trim().replace(/^["']|["']$/g,'');if(value)return value}return 'http://127.0.0.1:3000'}
const arg=process.argv.find(s=>s.startsWith('--url='))?.slice(6)||localOrigin();const base=new URL(arg);if(!['http:','https:'].includes(base.protocol)||!['127.0.0.1','localhost','[::1]'].includes(base.hostname)||base.username||base.password||base.pathname!=='/'||base.search||base.hash)throw Error('Only an isolated loopback origin is allowed.');
const rows=[];async function check(path,options,verify){try{const r=await fetch(new URL(path,base),{...options,redirect:'manual',signal:AbortSignal.timeout(10000)});const result=verify(r);rows.push({path,status:r.status,pass:result});await r.body?.cancel()}catch{rows.push({path,status:'unreachable',pass:false})}}
const noStore=r=>/no-store/i.test(r.headers.get('cache-control')||'');const blocked=r=>[401,403,404,503].includes(r.status);
await check('/admin/login',{},r=>r.status===200&&noStore(r)&&/noindex/i.test(r.headers.get('x-robots-tag')||'')&&!!(r.headers.get('content-security-policy-report-only')||r.headers.get('content-security-policy')));
await check('/admin/dashboard',{},r=>[303,307,308].includes(r.status)&&/\/admin\/login/.test(r.headers.get('location')||'')&&noStore(r));
for(const path of ['/api/admin/inbox','/api/admin/export/enquiries','/api/admin/media/00000000-0000-0000-0000-000000000000','/api/admin/quotation/00000000-0000-0000-0000-000000000000'])await check(path,{},r=>blocked(r)&&noStore(r));
await check('/api/admin/users',{method:'POST',headers:{origin:'https://invalid.example','content-type':'application/json'},body:'{}'},r=>[403,503].includes(r.status)&&noStore(r));
await check('/api/media/invalid',{},r=>r.status===404);console.table(rows);process.exitCode=rows.every(x=>x.pass)?0:1;
