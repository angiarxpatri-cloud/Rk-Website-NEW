import type {PublicData} from '../src/cms/public';
import {productExcerpt} from '../src/product-policy.mjs';
import {BRAND,canonical,categoryPath,fullArticle,origin,safeImage,serializeSchema} from '../src/seo/policy.mjs';
export default function SeoSchema({path,data,title,description}:{path:string;data:PublicData;title:string;description:string}){
 const base=origin(),url=canonical(path,base),org=base+'/#organization';const graph:Record<string,unknown>[]=[];
 if(!path){graph.push({'@type':'Organization','@id':org,name:BRAND,url:base+'/',logo:base+'/brand/rk-life-care-logo.webp',email:data.email,telephone:data.phone,location:[{'@type':'Place',name:'Corporate office',address:data.office},{'@type':'Place',name:'Manufacturing facility',address:data.factory}]},{'@type':'WebSite','@id':base+'/#website',name:BRAND,url:base+'/',publisher:{'@id':org},inLanguage:'en'});}
 graph.push({'@type':path==='about-us'?'AboutPage':path==='contact-us'?'ContactPage':'WebPage','@id':url+'#page',url,name:title,description,inLanguage:'en',isPartOf:{'@id':base+'/#website'}});
 const p=data.products.find(p=>'product/'+p.slug===path),b=data.blogs.find(b=>'blog/'+b.slug===path),s=[...data.services,...data.manufacturing].find(s=>s[1]===path);
 if(path){const trail=[{name:'Home',item:base+'/'}];if(p)trail.push({name:data.categories.find(c=>c.slug===p.categoryKey)?.name||'Products',item:canonical(categoryPath(p.categoryKey),base)});if(data.services.some(s=>s[1]===path))trail.push({name:'Services',item:base+'/services'});if(b)trail.push({name:'Blog',item:base+'/blog'});trail.push({name:title,item:url});graph.push({'@type':'BreadcrumbList',itemListElement:trail.map((t,i)=>({'@type':'ListItem',position:i+1,...t}))});}
 if(p){const image=safeImage(p.image,base);graph.push({'@type':'Product',name:p.name,url,category:p.category,...(image?{image}:{}),description:productExcerpt(p.description,300)||'Published product listing. Contact our team for approved documentation.'});}
 if(s)graph.push({'@type':'Service',name:s[0],description:s[2],url,provider:{'@id':org}});
 if(b&&fullArticle(b)){const image=safeImage(b.seoImage||b.image,base);graph.push({'@type':'BlogPosting',headline:b.title,description:b.summary,url,mainEntityOfPage:{'@id':url+'#page'},...(b.date?{datePublished:b.date}:{}),...(b.author?{author:{'@type':'Person',name:b.author}}:{}),...(image?{image}:{}),publisher:{'@id':org}});}
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeSchema({'@context':'https://schema.org','@graph':graph})}}/>;
}
