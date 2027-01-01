'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import CinematicShell from './motion/CinematicShell';
import {MOTION,EASING} from '../src/visualization/motion-tokens.mjs';
import {MOTION_PLAN,motionTier,revealPreset,shouldSuspendScroll} from '../src/visualization/motion-plan.mjs';

// Scroll ownership survives route changes. Native touch, keyboard, anchors and browser history remain authoritative.
function usePublicScroll(mode:string){
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(min-width:1051px) and (pointer:fine) and (prefers-reduced-motion: no-preference)',()=>{
   const desktop=motionTier({mode,desktop:true,saveData:!!(navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData,cores:navigator.hardwareConcurrency||4})==='full';
   // A smooth-scroll failure must not block the website; fall back to native scrolling.
   const createDesktopLenis=()=>{try{return desktop?new Lenis({duration:.85,smoothWheel:true,syncTouch:false,anchors:false,autoRaf:false,prevent:(node:HTMLElement)=>!!node.closest('dialog[open],.gallery-track,input,textarea,select,[contenteditable=true],.product-rail,.global-market-list')}):null}catch{return null}};
   const lenis=createDesktopLenis();
   if(!lenis)return;
   const tick=(t:number)=>lenis.raf(t*1000);
   const update=()=>ScrollTrigger.update();
   let suspended=false;
   const modalState=()=>{
    // Do not stop native document scrolling simply because an input has focus.
    const next=shouldSuspendScroll({hidden:document.hidden,dialogOpen:!!document.querySelector('dialog[open]')});
    if(next===suspended)return;suspended=next;
    if(next)lenis.stop();else lenis.start();
   };
   const observer=new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(n=>n instanceof Element&&(n.matches('dialog')||n.querySelector('dialog')))))modalState()});
   observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
   lenis.on('scroll',update);gsap.ticker.add(tick);document.addEventListener('visibilitychange',modalState);modalState();
   return()=>{observer.disconnect();document.removeEventListener('visibilitychange',modalState);gsap.ticker.remove(tick);lenis.off('scroll',update);if(lenis)lenis.destroy()};
  });
  return()=>mm.revert();
 },[mode]);
}

export default function Motion({mode="auto"}:{mode?:string}){
 const path=usePathname();usePublicScroll(mode);
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  const root=document.querySelector<HTMLElement>('.rk-public');if(!root)return;
  const mm=gsap.matchMedia();
  let started=false,timer=0;
  const boot=()=>{
  if(started||!document.documentElement.hasAttribute('data-page-ready'))return;
  started=true;
  timer=window.setTimeout(()=>{
  mm.add({motion:'(prefers-reduced-motion: no-preference)',desktop:'(min-width:1051px) and (pointer:fine)'},({conditions})=>{
   if(!conditions?.motion)return;
   const tier=motionTier({mode,desktop:!!conditions.desktop,saveData:!!(navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData,cores:navigator.hardwareConcurrency||4});
   if(tier==='off')return;
   const contexts=new Map<Element,gsap.Context>();
   let refreshFrame=0,disposed=false,registrationPending=false;
   const refresh=()=>{if(!disposed&&!refreshFrame)refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;if(disposed)return;if(registrationPending){registrationPending=false;register()}ScrollTrigger.refresh()})};
   function register(){
    for(const [el,ctx] of contexts)if(!root!.contains(el)){ctx.revert();contexts.delete(el)}
    for(const item of MOTION_PLAN){
     const candidates=Array.from(root!.querySelectorAll<HTMLElement>(item.selector));
     candidates.forEach((el,i)=>{
      if(contexts.has(el)||el.closest('.cinema,.image-dialog')||el.closest('dialog,.luxury-mega,.scientific-viewer,.catalog-controls')||!el.getClientRects().length)return;
      if(el.closest('#facility-hero')&&!document.getElementById('facility-hero')?.hasAttribute('data-hero-ready'))return;
      const preset=revealPreset(item.mode,tier);
      const ctx=gsap.context(()=>{
       // Leave server-rendered content visible until its own entrance actually runs.
       gsap.from(el,{...preset.from,duration:preset.duration,ease:item.mode==='words'?EASING.editorial:EASING.standard,delay:item.mode==='words'?Math.min(i,12)*preset.stagger:0,immediateRender:false,clearProps:Object.keys(preset.from).map(k=>k==='x'||k==='y'||k==='scale'||k==='scaleX'?'transform':k).join(','),...(item.trigger==='scroll'?{scrollTrigger:{trigger:el,start:'top 92%',once:true}}:{})});
      },el);contexts.set(el,ctx);
     });
    }
   }
   const ctx=gsap.context(()=>{
    // A single transform owner: image parallax on the inner image, masking on its picture.
    if(tier==='full')root.querySelectorAll<HTMLElement>('.chapter-image picture img').forEach(el=>gsap.fromTo(el,{yPercent:-2,scale:1.05},{yPercent:2,scale:1.05,ease:'none',scrollTrigger:{trigger:el.closest('.chapter-image')||el,start:'top bottom',end:'bottom top',scrub:true}}));
    let firstVisit=false;try{firstVisit=path==='/'&&!sessionStorage.getItem('rk-intro-seen');if(firstVisit)sessionStorage.setItem('rk-intro-seen','1')}catch{}
    if(firstVisit)gsap.from(root.querySelector('.header .brand'),{y:4,opacity:.9,duration:MOTION.headline,ease:EASING.editorial,immediateRender:false,clearProps:'opacity,transform'});
    const progress=root.querySelector('.progress');if(progress)gsap.to(progress,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
    // Counters retain their accessible final value; only the aria-hidden visual number is animated.
    root.querySelectorAll<HTMLElement>('[data-count][aria-hidden=true]').forEach(el=>{const n=Number(el.dataset.count),s={v:0};if(!Number.isFinite(n))return;gsap.to(s,{v:n,duration:1.15,ease:EASING.standard,scrollTrigger:{trigger:el,start:'top 92%',once:true},onUpdate:()=>{el.textContent=Math.round(s.v)+(el.dataset.suffix||'')}})});
    // Existing chapter-story uses native CSS sticky layout; no JS pins or forced scrolling.
   },root);
   register();
   const onHero=()=>{registrationPending=true;refresh()};
   document.addEventListener('rk-hero-ready',onHero);
   const observer=new MutationObserver(records=>{if(records.some(r=>r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1)||r.type==='attributes')){registrationPending=true;refresh()}});
   const main=root.querySelector('main');if(main)observer.observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']});
   const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(refresh);if(main)resize?.observe(main);
   // A direct anchor or a back/forward visit is not intercepted or reset.
   refresh();
   return()=>{disposed=true;document.removeEventListener('rk-hero-ready',onHero);observer.disconnect();resize?.disconnect();cancelAnimationFrame(refreshFrame);for(const ctx of contexts.values())ctx.revert();contexts.clear();ctx.revert();root.querySelectorAll<HTMLElement>('[data-count][aria-hidden=true]').forEach(el=>{el.textContent=el.dataset.count+(el.dataset.suffix||'')})};
  });
  },0);
  };
  boot();
  document.addEventListener('rk-page-ready',boot);
  return()=>{clearTimeout(timer);document.removeEventListener('rk-page-ready',boot);mm.revert()};
 },[path,mode]);
 return <><div className="progress" aria-hidden="true"/><div key={path} className="route-motion-accent" aria-hidden="true"/><CinematicShell/></>;
}
