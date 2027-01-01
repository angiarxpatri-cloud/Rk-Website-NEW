'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import ScientificMark from './ScientificMark';
import {effectsTier} from '../../src/visualization/effects-tier.mjs';

function motionBlocked(){
 return matchMedia('(prefers-reduced-motion: reduce)').matches||document.querySelector('.rk-public')?.getAttribute('data-motion-mode')==='off';
}

export default function CinematicShell(){
 const path=usePathname();
 const [curtain,setCurtain]=useState(false);
 const [intro,setIntro]=useState(false);
 const opened=useRef(false);
 useEffect(()=>{
  if(path!=='/'||motionBlocked())return;
  let seen=true;
  try{seen=sessionStorage.getItem('rk-intro-seen')==='1';if(!seen)sessionStorage.setItem('rk-intro-seen','1');}catch{return;}
  if(seen)return;
  setIntro(true);
  const timer=window.setTimeout(()=>setIntro(false),1100);
  return()=>{clearTimeout(timer);setIntro(false);};
 },[path]);
 useEffect(()=>{
  const root=document.querySelector('.rk-public');
  root?.classList.toggle('is-intro',intro);
  return()=>root?.classList.remove('is-intro');
 },[intro]);
 useEffect(()=>{
  if(!opened.current){opened.current=true;return;}
  if(motionBlocked()){setCurtain(false);return;}
  setCurtain(true);
  const timer=window.setTimeout(()=>setCurtain(false),520);
  return()=>clearTimeout(timer);
 },[path]);
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>('.rk-public');
  if(!root)return;
  const publish=()=>{const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;root.dataset.fxTier=effectsTier({reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,mode:root.getAttribute('data-motion-mode')||'auto',cores:navigator.hardwareConcurrency||4,saveData:!!connection?.saveData,fine:matchMedia('(pointer:fine)').matches,width:window.innerWidth});};
  publish();
  const tierMedia=matchMedia('(prefers-reduced-motion: reduce)');
  tierMedia.addEventListener('change',publish);
  window.addEventListener('resize',publish);
  if(motionBlocked())return()=>{tierMedia.removeEventListener('change',publish);window.removeEventListener('resize',publish);};
  const desktop=matchMedia('(min-width:1051px) and (pointer:fine)').matches;
  const light=root.getAttribute('data-motion-mode')==='light';
  gsap.registerPlugin(ScrollTrigger);
  let ctx:gsap.Context|null=null;
  let queued=0;
  const boot=()=>{
   if(ctx||queued||!document.documentElement.hasAttribute('data-page-ready'))return;
   queued=window.setTimeout(()=>{
   if(ctx)return;
   ctx=gsap.context(()=>{
   if(desktop&&!light){
    root.querySelectorAll<HTMLElement>('[data-parallax]').forEach(el=>{
     const distance=Math.min(16,Math.max(4,Number(el.dataset.parallax)||10));
     gsap.fromTo(el,{y:-distance},{y:distance,ease:'none',immediateRender:false,scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}});
    });
    const rail=root.querySelector<HTMLElement>('.manufacture-rail > span');
    const story=root.querySelector('.chapter-story');
    if(rail&&story)gsap.fromTo(rail,{scaleX:0},{scaleX:1,ease:'none',transformOrigin:'left center',scrollTrigger:{trigger:story,start:'top 75%',end:'bottom 55%',scrub:true}});
    if(root.querySelector('.intro-copy h2'))gsap.from('.intro-copy h2',{y:28,duration:.8,ease:'power2.out',immediateRender:false,scrollTrigger:{trigger:'.intro-copy',start:'top 82%',once:true}});
    if(root.querySelector('.portfolio-panels'))gsap.from('.portfolio-panel',{x:(i:number)=>i%2===0?-28:28,duration:.7,stagger:.08,ease:'power2.out',immediateRender:false,scrollTrigger:{trigger:'.portfolio-panels',start:'top 80%',once:true}});
    if(root.querySelector('.home-service-ledger'))gsap.from('.home-service-row',{y:16,duration:.55,stagger:.05,ease:'power2.out',immediateRender:false,scrollTrigger:{trigger:'.home-service-ledger',start:'top 78%',once:true}});
    const enter=(selector:string,vars:gsap.TweenVars)=>{const el=root.querySelector(selector);if(el)gsap.from(el,{duration:.7,ease:'power2.out',immediateRender:false,scrollTrigger:{trigger:el,start:'top 92%',once:true},...vars});};
    enter('.about-hero h1',{x:-28});
    enter('.catalog-hero h1',{y:22});
    enter('.pagehero-product h1',{y:16});
    enter('.industrial-hero h1',{y:30});
    enter('.b2b-hero h1',{x:22});
    enter('.quality-assurance .quality-hero h1',{y:14});
    enter('.quality-control .quality-hero h1',{x:-18});
    enter('.quality-documents .quality-hero h1',{y:10});
    enter('.editorial-reading h1',{y:18});
    enter('.contact-editorial-hero h1',{y:20});
    enter('.global-hero h1',{y:24});
    enter('.pagehero-search h1',{x:-16});
    const reading=root.querySelector('.editorial-public');
    const bar=root.querySelector<HTMLElement>('.read-progress');
    if(reading&&bar){bar.hidden=false;gsap.fromTo(bar,{scaleX:0},{scaleX:1,ease:'none',transformOrigin:'left center',scrollTrigger:{trigger:reading,start:'top 30%',end:'bottom bottom',scrub:true}});}
   }
  },root);
   },0);
  };
  boot();
  document.addEventListener('rk-page-ready',boot);
  let card:HTMLElement|null=null;
  let button:HTMLElement|null=null;
  const clearCard=()=>{card?.classList.remove('is-tilting');card?.style.removeProperty('--tilt-x');card?.style.removeProperty('--tilt-y');card=null;};
  const clearButton=()=>{button?.style.removeProperty('--nudge-x');button?.style.removeProperty('--nudge-y');button=null;};
  const move=(e:PointerEvent)=>{
   if(!desktop||e.pointerType!=='mouse')return;
   const target=e.target instanceof Element?e.target:null;
   const nextCard=target?.closest<HTMLElement>('.portfolio-panel, .home-insight, .credential-row article')||null;
   if(nextCard&&root.contains(nextCard)){
    if(card&&card!==nextCard)clearCard();
    const r=nextCard.getBoundingClientRect();
    card=nextCard;
    card.classList.add('is-tilting');
    card.style.setProperty('--tilt-x',`${(-(e.clientY-r.top)/r.height+.5)*4}deg`);
    card.style.setProperty('--tilt-y',`${((e.clientX-r.left)/r.width-.5)*5}deg`);
   }else if(card)clearCard();
   const nextButton=target?.closest<HTMLElement>('a.button, button.button')||null;
   if(nextButton&&root.contains(nextButton)&&!nextButton.closest('dialog')){
    if(button&&button!==nextButton)clearButton();
    const r=nextButton.getBoundingClientRect();
    button=nextButton;
    button.style.setProperty('--nudge-x',`${((e.clientX-r.left)/r.width-.5)*6}px`);
    button.style.setProperty('--nudge-y',`${((e.clientY-r.top)/r.height-.5)*4}px`);
   }else if(button)clearButton();
  };
  const leave=()=>{clearCard();clearButton();};
  if(desktop){root.addEventListener('pointermove',move);root.addEventListener('pointerleave',leave);}
  return()=>{clearTimeout(queued);const bar=root.querySelector<HTMLElement>('.read-progress');if(bar)bar.hidden=true;document.removeEventListener('rk-page-ready',boot);tierMedia.removeEventListener('change',publish);window.removeEventListener('resize',publish);ctx?.revert();root.removeEventListener('pointermove',move);root.removeEventListener('pointerleave',leave);clearCard();clearButton();};
 },[path]);
 return <><div className="read-progress" aria-hidden="true" hidden/><div className={'route-curtain'+(curtain?' is-on':'')} aria-hidden="true"/>{intro&&<div className="brand-intro" aria-hidden="true"><ScientificMark className="brand-intro-mark"/></div>}</>;
}
