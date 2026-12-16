import {readFileSync} from 'node:fs';
const report=JSON.parse(readFileSync('docs/evidence/image-duplicate-audit.json','utf8'));
const stem=url=>url.replace(/-(?:480|768|960|mobile)(?=\.webp$)/,'').replace(/\.(webp|png|jpe?g)$/,'');
let family=0, cross=[];
for(const pair of report.near){
 if(stem(pair.a)===stem(pair.b)) family++;
 else cross.push(pair);
}
console.log(JSON.stringify({near:report.near.length,sameFamily:family,crossFamily:cross.length,cross:cross.slice(0,25)},null,2));
