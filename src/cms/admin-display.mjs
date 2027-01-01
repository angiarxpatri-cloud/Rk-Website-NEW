export function titleCase(value){
 const text=String(value||'').trim();
 if(!text)return '';
 return text.replaceAll('_',' ').replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase());
}
export function roleLabel(role){return titleCase(role)}
export function recordCountLabel(count){
 const n=Number(count)||0;
 return n+' '+(n===1?'record':'records')+' loaded';
}
export function actorLabel(id,names={}){
 const key=String(id||'');
 if(names[key])return names[key];
 if(key==='local-admin-repair')return 'Local admin repair';
 if(key==='bootstrap-super-admin')return 'RK Life Care administrator';
 return key||'Unknown';
}
export function formatWhen(value){
 if(!value)return '';
 const date=value instanceof Date?value:new Date(value);
 if(Number.isNaN(date.getTime()))return String(value);
 return date.toISOString().slice(0,16).replace('T',' ')+' UTC';
}
export function publicStatusLabel(module,published){
 if(!published||typeof published!=='object')return 'Not published';
 if(module==='certifications'&&published.publicVisibility!=='yes')return 'Published, hidden from public register';
 return 'Live snapshot';
}
export function workerIsStale(lastCompleted,now=Date.now(),maxAgeMs=15*60*1000){
 if(!lastCompleted)return true;
 const time=new Date(lastCompleted).getTime();
 return !Number.isFinite(time)||now-time>maxAgeMs;
}
