// Copies imported product images and details into an already seeded CMS database.
// Only empty fields are filled, so edits made in the admin portal are kept.
import {readFileSync} from 'node:fs';
import {db,close} from '../src/cms/db.mjs';
const site=JSON.parse(readFileSync(new URL('../content/site.json',import.meta.url)));
const apply=process.argv.includes('--apply');
const targets=[...site.products.map(p=>['products',p,['image','gallery','description']]),...site.productCategories.map(c=>['product-categories',c,['description']])];
function fill(current,source,fields){
 if(!current)return current;
 const next={...current};
 for(const f of fields)if(!next[f]&&source[f])next[f]=source[f];
 if(/catalog \(source listing\)$/.test(next.category||''))next.category=source.category;
 return next;
}
try{
 const c=(await db()).collection('content');let changed=0;
 for(const [module,source,fields] of targets){
  const row=await c.findOne({module,key:source.slug});
  if(!row){console.log('missing',module,source.slug);continue;}
  const draft=fill(row.draft,source,fields),published=fill(row.published,source,fields);
  if(JSON.stringify(draft)===JSON.stringify(row.draft)&&JSON.stringify(published)===JSON.stringify(row.published))continue;
  changed++;
  if(apply)await c.updateOne({_id:row._id,version:row.version},{$set:{draft,...(published?{published}:{}),updatedAt:new Date()},$inc:{version:1},$push:{history:{$each:[{action:'import-products',actor:'product-import',at:new Date(),previous:row.draft}],$slice:-25}}});
 }
 console.log(apply?`Updated ${changed} records.`:`${changed} records would be updated. Re-run with --apply after taking a backup.`);
}finally{await close()}
