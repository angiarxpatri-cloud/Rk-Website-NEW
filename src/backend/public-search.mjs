import {editorialTopics} from '../editorial-policy.mjs';
import {rankedSearch} from './search.mjs';
import {categoryPath} from '../seo/policy.mjs';
import {publishedPaths} from '../qa-policy.mjs';
export function searchIndex(data){
 const allowed=publishedPaths(data);
 const pages=[['About us','/about-us'],['All products','/products'],['Our locations','/our-locations'],['Global presence','/global-presence'],['Manufacturing','/manufacturing'],['Services','/services'],['Quality assurance','/quality-assurance'],['Quality control','/quality-control'],['Quality and certificates','/certificate'],['Contact us','/contact-us'],['Blog','/blog'],['Corporate news','/news'],['Infrastructure','/infrastructure'],['Gallery','/gallery'],['Careers','/careers']].map(([title,url])=>({title,url,category:'pages',description:''}));
 const entries=[...pages,...editorialTopics(data.blogs).map(t=>({title:t.name+' insights',url:'/blog/category/'+t.slug,category:'pages',description:'Published article topics'})),...data.categories.map(c=>({title:c.name,url:'/'+categoryPath(c.slug),category:'pages',description:c.description||''})),...data.services.map(([title,s,description])=>({title,url:'/'+s,description,category:'services'})),...data.manufacturing.map(([title,s,description])=>({title,url:'/'+s,description,category:'manufacturing'})),...data.products.map(p=>({title:p.name,url:'/product/'+p.slug,description:[p.category,p.strength,p.genericName,p.composition,p.dosageForm].filter(Boolean).join(' '),category:'products'})),...data.blogs.map(b=>({title:b.title,url:'/blog/'+b.slug,description:b.summary,category:'blogs'})),...data.pages.map(p=>({title:p.title,url:'/'+p.slug,description:p.description||'',category:'pages'})),...(data.careers.length?[{title:'Careers',url:'/careers',description:data.careers.map(p=>p.title).join(', '),category:'pages'}]:[])];
 return [...new Map(entries.filter(i=>allowed.has(i.url)&&!/^\/(?:admin|api)(?:\/|$)/i.test(i.url)&&typeof i.title==='string'&&i.title.trim()).map(i=>[i.url,i])).values()];
}
export const searchGroups=['products','manufacturing','services','blogs','pages'];
export function groupedSearch(index,query,category='all',limit=10){const results=rankedSearch(index,String(query).slice(0,200),category);return {results,groups:searchGroups.map(category=>({category,items:results.slice(0,limit).filter(i=>i.category===category)})).filter(g=>g.items.length)}}
