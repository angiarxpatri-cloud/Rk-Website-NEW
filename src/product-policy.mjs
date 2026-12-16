// Catalog state is public, bounded and contains no personal information.
export const PRODUCT_PAGE_SIZE=12;
export const PRODUCT_SORTS=['source','az','za','category'];
export function catalogState(query,categories,category='all'){
 const p=new URLSearchParams(query),known=new Set(categories.map(c=>c.slug));
 const requested=p.get('category')||'all',sort=p.get('sort')||'source';
 const page=Number(p.get('page')||1);
 return {q:(p.get('q')||'').slice(0,160),cat:category!=='all'?category:known.has(requested)?requested:'all',sort:PRODUCT_SORTS.includes(sort)?sort:'source',strength:(p.get('strength')||'').slice(0,80),page:Number.isSafeInteger(page)&&page>0?Math.min(page,10000):1};
}
export function catalogQuery(state,category='all'){
 const p=new URLSearchParams();if(state.q)p.set('q',state.q.slice(0,160));if(category==='all'&&state.cat!=='all')p.set('category',state.cat);if(state.sort!=='source')p.set('sort',state.sort);if(state.strength)p.set('strength',state.strength);if(state.page>1)p.set('page',String(state.page));return p.toString();
}
export function strengthOptions(products,category){return [...new Set(products.filter(p=>category==='all'||p.categoryKey===category).map(p=>p.strength).filter(s=>typeof s==='string'&&s.trim()))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));}
export function filterStrength(products,strength){return strength?products.filter(p=>p.strength===strength):products;}
export function publicProductOrder(products){return [...products].sort((a,b)=>{const order=p=>/^\d{1,4}$/.test(p.displayOrder||'')?Number(p.displayOrder):10000;return order(a)-order(b)});}
export function productDisplayIssue(value){return value?.displayOrder&&!/^\d{1,4}$/.test(value.displayOrder)?'Display order must be a number from 0 to 9999.':undefined;}
// One filter draft policy for mobile and desktop; no separate product dataset.
export function catalogFilterDraft(state,categories,products,category='all',patch={}){
 const draft={cat:state.cat,sort:state.sort,strength:state.strength,...patch};
 const cat=category!=='all'?category:categories.some(c=>c.slug===draft.cat)?draft.cat:'all';
 const sort=PRODUCT_SORTS.includes(draft.sort)?draft.sort:'source';
 const strength=strengthOptions(products,cat).includes(draft.strength)?draft.strength:'';
 return {cat,sort,strength};
}
