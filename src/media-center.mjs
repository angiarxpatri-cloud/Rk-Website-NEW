import {CORPORATE_FILM,galleryIssue} from './industrial-policy.mjs';
import {publicEvidenceImage} from './media-policy.mjs';
import {safeContentUrl} from './security/policy.mjs';
export {CORPORATE_FILM};
export function mediaCatalog(gallery=[]){
 const film={id:'corporate-film',kind:'film',category:'corporate',title:'Inside RK Life Care',description:'Original company film. Playback uses the preserved video file.',src:CORPORATE_FILM,source:'',alt:'Original RK Life Care corporate film',order:0};
 const concept={id:'media-science',kind:'concept',category:'editorial',title:'Scientific glass study',description:'AI-generated concept for this media center. Not a photograph of an RK Life Care facility, product or laboratory.',src:'',source:'/images/ai-generated/media/media-science.webp',alt:'AI-generated unbranded glass vials on a dark laboratory bench, not a company photograph',order:10};
 const images=(gallery||[]).filter(item=>{if(!item||typeof item.title!=='string'||item.mediaKind==='film'||item.image===CORPORATE_FILM||galleryIssue(item))return false;const image=publicEvidenceImage(item.image);return !!image&&safeContentUrl(image);}).map((item,index)=>({id:'published-'+index,kind:'image',category:item.classification==='facility-original'?'facility':(item.category||'editorial'),title:item.title,description:item.description||'',src:'',source:item.image,alt:item.alt||item.title,order:/^\d{1,4}$/.test(item.displayOrder||'')?Number(item.displayOrder):200+index}));
 return [film,concept,...images].sort((a,b)=>a.order-b.order||a.title.localeCompare(b.title));
}
/** @param {{id:string,kind:string,category:string,title:string,description:string,src:string,source:string,alt:string,order:number}[]} items @param {{q?:string,category?:string}} [filters] @returns {{id:string,kind:string,category:string,title:string,description:string,src:string,source:string,alt:string,order:number}[]} */
export function filterMedia(items,{q='',category='all'}={}){
 const words=String(q||'').toLowerCase().trim().slice(0,160).split(/\s+/).filter(Boolean);
 return items.filter(item=>(category==='all'||item.category===category)&&words.every(word=>`${item.title} ${item.description} ${item.category}`.toLowerCase().includes(word)));
}
