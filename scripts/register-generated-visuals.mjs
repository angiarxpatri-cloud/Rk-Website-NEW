import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const assets='C:/Users/Administrator/.cursor/projects/c-Users-Administrator-Downloads-rk-lifecare-2-module18/assets';
const jobs=[
 ['home','quality-analytical-precision','home-quality-glassware','/','quality','AI-generated empty laboratory glassware on a white bench. Not RK Life Care equipment, a test result, or a certificate.'],
 ['quality','quality-assurance-field','quality-assurance-field','/quality-assurance','quality-concept','AI-generated unbranded glass vials in a rack. Not a photograph of the Jhajjar facility or a marketed product.'],
 ['quality','quality-control-bench','quality-control-bench','/quality-control','quality-concept','AI-generated empty flask and pipette. Not an inventory of laboratory equipment or an analytical result.'],
 ['contact','contact-scientific-field','contact-scientific-field','/contact-us','contact-concept','AI-generated abstract glass network. Not a map, a shipping route, or a company photograph.']
];
const made=[];
for(const [folder,name,placement,page,section,alt] of jobs){
 const dir=path.join('public/images/ai-generated',folder);
 mkdirSync(dir,{recursive:true});
 const input=path.join(assets,name+'.jpg');
 for(const [w,h,suffix] of [[1672,941,''],[960,540,'-960'],[480,270,'-480']]){
  const dest=path.join(dir,`${name}${suffix}.webp`);
  await sharp(input).rotate().resize(w,h,{fit:'cover',position:'attention'}).webp({quality:76}).toFile(dest);
  const bytes=readFileSync(dest);
  const url=`/images/ai-generated/${folder}/${name}${suffix}.webp`;
  made.push({url,dest,alt,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),w,h,placement,page,section,master:suffix==='',family:`/images/ai-generated/${folder}/${name}.webp`});
 }
}
const manifestPath='docs/media-asset-manifest.json';
const manifest=JSON.parse(readFileSync(manifestPath,'utf8'));
const existing=new Set(manifest.assets.map(a=>a.path));
for(const item of made){
 if(existing.has(item.url)) throw new Error('already registered '+item.url);
 manifest.assets.push({
  id:createHash('sha256').update(item.url).digest('hex').slice(0,16),
  filename:path.basename(item.url),
  path:item.url,
  sourceClassification:'AI-generated conceptual',
  aiGenerated:true,
  source:'Cursor image generation, December 2026',
  generationDescription:item.alt,
  intendedPage:item.page,
  intendedSection:item.section,
  intendedPlacement:item.placement,
  width:item.w,
  height:item.h,
  bytes:item.bytes,
  altText:item.alt,
  desktopVariant:item.family,
  mobileVariants:[item.family.replace('.webp','-960.webp'),item.family.replace('.webp','-480.webp')],
  sha256:item.sha256,
  visualHash:null,
  usageStatus:'source referenced',
  usage:[],
  sourceReferences:['components/EditorialImage.tsx'],
  license:'Generated conceptual asset; not company photography or evidence',
  generationStatus:'generated and converted to WebP',
  placementId:item.placement,
  assignedComponent:'EditorialImage',
  optimizationStatus:'WebP responsive family',
  integrationStatus:'referenced from visual key',
  visualVerificationStatus:'generated locally; captioned as a concept, not a photograph of RK Life Care'
 });
}
writeFileSync(manifestPath,JSON.stringify(manifest,null,2)+'\n');
const fpPath='src/media-fingerprints.mjs';
let fp=readFileSync(fpPath,'utf8');
const lines=made.map(item=>`  "${item.sha256}": "${item.placement}",`).join('\n');
if(!fp.includes(made[0].sha256)) fp=fp.replace('"facility-hero"\n});','"facility-hero",\n'+lines+'\n});');
writeFileSync(fpPath,fp);
console.log(JSON.stringify(made.map(m=>({url:m.url,bytes:m.bytes,sha256:m.sha256})),null,2));
