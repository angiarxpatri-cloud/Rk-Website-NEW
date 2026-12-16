'use client';
import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';

function cue(target:Element|null){
 if(!target)return '';
 if(target.closest('.facility-film-poster, .about-film-panel summary'))return 'Play video';
 if(target.closest('.gallery-image-button'))return 'View image';
 if(target.closest('.product-card'))return 'View product';
 if(target.closest('.product-rail, .gallery-track, .canvas-shell'))return 'Drag';
 if(target.closest('.hero-field-canvas, .fluid-canvas, [data-science-action="activate"], .portfolio-panel, a.textlink, a.editorial-link'))return 'Explore';
 return '';
}

export default function InteractionCursor(){
 const ref=useRef<HTMLDivElement>(null);
 const path=usePathname();
 useEffect(()=>{
  const media=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const el=ref.current;
  if(!el)return;
  const label=el.querySelector<HTMLElement>('.interaction-cursor-label');
  let frame=0,x=0,y=0;
  const hide=()=>{el.hidden=true;};
  const move=(e:PointerEvent)=>{
   const mode=document.querySelector('.rk-public')?.getAttribute('data-motion-mode');
   if(!media.matches||document.hidden||e.pointerType!=='mouse'||!!document.querySelector('dialog[open]')||mode==='off'||mode==='light'){hide();return;}
   const text=cue(e.target instanceof Element?e.target:null);
   if(!text){hide();return;}
   if(label)label.textContent=text;
   x=e.clientX;y=e.clientY;
   el.hidden=false;
   if(!frame)frame=requestAnimationFrame(()=>{frame=0;el.style.transform=`translate(${Math.min(x+16,window.innerWidth-170)}px,${Math.min(y+16,window.innerHeight-42)}px)`;});
  };
  window.addEventListener('pointermove',move,{passive:true});
  window.addEventListener('blur',hide);
  window.addEventListener('scroll',hide,{passive:true});
  document.addEventListener('pointerleave',hide);
  media.addEventListener('change',hide);
  return()=>{cancelAnimationFrame(frame);hide();window.removeEventListener('pointermove',move);window.removeEventListener('blur',hide);window.removeEventListener('scroll',hide);document.removeEventListener('pointerleave',hide);media.removeEventListener('change',hide);};
 },[path]);
 return <div ref={ref} className="interaction-cursor" aria-hidden="true" hidden><span className="interaction-cursor-ring"/><span className="interaction-cursor-label"/></div>;
}
