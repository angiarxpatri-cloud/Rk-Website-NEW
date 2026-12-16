'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {useSite} from './PublicProvider';
import ProductVisual from './ProductVisual';
export default function ProductRail({exclude='',limit=6,category='',homepage=false}:{exclude?:string,limit?:number,category?:string,homepage?:boolean}){
 const data=useSite();
 const rail=useRef<HTMLDivElement>(null);
 const [progress,setProgress]=useState(0);
 const items=data.products.filter(p=>p.slug!==exclude&&(!category||p.categoryKey===category)).slice(0,limit);
 useEffect(()=>{
  const el=rail.current;
  if(!el)return;
  const sync=()=>{const max=el.scrollWidth-el.clientWidth;setProgress(max>8?el.scrollLeft/max:0);};
  sync();
  el.addEventListener('scroll',sync,{passive:true});
  window.addEventListener('resize',sync);
  return()=>{el.removeEventListener('scroll',sync);window.removeEventListener('resize',sync);};
 },[items.length,category,exclude]);
 const move=(direction:number)=>{rail.current?.scrollBy({left:direction*340,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
 return <div className="rail-block"><div className="rail-head"><span className="eyebrow">From the published catalog</span><div className="rail-buttons"><button aria-label="Previous products" onClick={()=>move(-1)}>←</button><button aria-label="Next products" onClick={()=>move(1)}>→</button></div></div><div className={"product-rail"+(homepage?" home-product-rail":"")} ref={rail} tabIndex={0} aria-label="Product listings" onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}}}>{items.map(p=><Link className="product-card" key={p.slug} href={'/product/'+p.slug}>{homepage&&!p.image?<div className="home-product-label"><span className="eyebrow">{data.categories.find(c=>c.slug===p.categoryKey)?.name||'Published product'}</span><span aria-hidden="true">↗</span></div>:<ProductVisual product={p}/>}<div className="product-info"><h3>{p.name}</h3><span className="textlink">View details ↗</span></div></Link>)}</div><div className="rail-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress*100)} aria-label="Product list position"><span style={{transform:`scaleX(${progress})`}}/></div></div>;
}
