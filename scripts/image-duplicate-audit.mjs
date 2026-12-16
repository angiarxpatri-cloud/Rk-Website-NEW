import {createHash} from 'node:crypto';
import {mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, relative, sep} from 'node:path';
import sharp from 'sharp';

function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(join(dir,x.name)):[join(dir,x.name)]);}
const files=walk('public').filter(p=>/\.(?:png|jpe?g|webp|avif|gif)$/i.test(p));
const byHash=new Map();
const rows=[];
for(const file of files){
 const bytes=readFileSync(file);
 const sha256=createHash('sha256').update(bytes).digest('hex');
 const url='/'+relative('public',file).split(sep).join('/');
 let dhash=null;
 try{
  const {data}=await sharp(bytes).grayscale().resize(9,8,{fit:'fill'}).raw().toBuffer({resolveWithObject:true});
  dhash='';
  for(let y=0;y<8;y++) for(let x=0;x<8;x++) dhash+=data[y*9+x]>data[y*9+x+1]?'1':'0';
 }catch{dhash=null;}
 rows.push({url,bytes:bytes.length,sha256,dhash});
 if(!byHash.has(sha256)) byHash.set(sha256,[]);
 byHash.get(sha256).push(url);
}
const exact=[...byHash.entries()].filter(([,urls])=>urls.length>1).map(([sha256,urls])=>({sha256,urls}));
function hamming(a,b){let n=0; for(let i=0;i<a.length;i++) if(a[i]!==b[i]) n++; return n;}
const near=[];
for(let i=0;i<rows.length;i++) for(let j=i+1;j<rows.length;j++){
 if(!rows[i].dhash||!rows[j].dhash||rows[i].sha256===rows[j].sha256) continue;
 const distance=hamming(rows[i].dhash,rows[j].dhash);
 if(distance<=6) near.push({distance,a:rows[i].url,b:rows[j].url});
}
mkdirSync('docs/evidence',{recursive:true});
const report={files:rows.length,exactDuplicateGroups:exact.length,nearPairs:near.length,exact,near};
writeFileSync('docs/evidence/image-duplicate-audit.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({files:rows.length,exactDuplicateGroups:exact.length,nearPairs:near.length}));
