// Registers imported product photographs in the media manifest using docs/product-media-sources.json.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>JSON.parse(readFileSync(path.join(root,p),'utf8'));
const sha=b=>createHash('sha256').update(b).digest('hex');
const manifest=read('docs/media-asset-manifest.json');
const names=new Map(read('content/site.json').products.map(p=>[p.slug,p.name]));
const existing=new Set(manifest.assets.map(a=>a.path));
let added=0;
for(const product of read('docs/product-media-sources.json').products)for(const image of product.images){
 if(existing.has(image.path))continue;
 const bytes=readFileSync(path.join(root,'public',image.path));
 const {width,height}=await sharp(bytes).metadata();
 manifest.assets.push({id:sha(image.path).slice(0,16),filename:path.basename(image.path),path:image.path,sourceClassification:'Company product listing image',aiGenerated:false,source:image.source,generationDescription:null,intendedPage:'/product/'+product.slug,intendedSection:'product-detail',intendedPlacement:'product-'+product.slug,width,height,bytes:bytes.length,altText:names.get(product.slug)||null,desktopVariant:image.path,mobileVariants:[],sha256:sha(bytes),visualHash:null,usageStatus:'source referenced',usage:[],sourceReferences:['content/site.json'],license:'Imported from the existing company website; company review before publication',generationStatus:'source file converted to WebP',placementId:null,assignedComponent:'ProductVisual / VisualZoom',optimizationStatus:'WebP',integrationStatus:'referenced from content/site.json',visualVerificationStatus:'imported from the matching company product page'});
 existing.add(image.path);added++;
}
writeFileSync(path.join(root,'docs/media-asset-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({added,total:manifest.assets.length}));
