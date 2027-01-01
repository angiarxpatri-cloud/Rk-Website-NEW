'use client';
/* eslint-disable @next/next/no-img-element -- Pre-sized or original media is served directly. */
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {ArrowUpRight,ArrowRight,Pause,Play} from 'lucide-react';
import HeroField from './motion/HeroField';
import {heroContent,heroMayPlay} from '../src/hero-policy.mjs';
import type {PublicData} from '../src/cms/public';
const poster='/images/ai-generated/posters/homepage-video-cover.webp';
const mobilePoster='/images/ai-generated/posters/homepage-video-cover-768.webp';
export default function FacilityHero({homepage}:{homepage:PublicData['homepage']}){
 const config=heroContent(homepage);
 const video=useRef<HTMLVideoElement>(null),section=useRef<HTMLElement>(null),row=useRef<HTMLDivElement>(null),paused=useRef(false),manual=useRef(false),sync=useRef<()=>void>(()=>{});
 const [playing,setPlaying]=useState(false),[loaded,setLoaded]=useState(false),[failed,setFailed]=useState(false),[panel,setPanel]=useState(0);
 useEffect(()=>{const v=video.current,el=section.current;if(el){el.setAttribute('data-hero-ready','');document.dispatchEvent(new Event('rk-hero-ready'))}if(!v||!el)return;let visible=typeof IntersectionObserver==='undefined',filmOpen=false,disposed=false;const activeScenes=new Set<symbol>();const mobile=matchMedia('(max-width:767px)');const connection=(navigator as Navigator&{connection?:{saveData?:boolean;effectiveType?:string;addEventListener?:(n:string,f:()=>void)=>void;removeEventListener?:(n:string,f:()=>void)=>void}}).connection;const restricted=()=>mobile.matches||!!connection?.saveData||/^(slow-2g|2g|3g)$/.test(connection?.effectiveType||'');
 const update=()=>{if(disposed)return;if(activeScenes.size>0){/* vial stays on the hero with the film */}if(!heroMayPlay({paused:paused.current,manual:manual.current,restricted:restricted(),mode:config.videoMode,visible,hidden:document.hidden,filmOpen,sceneActive:false,dialogOpen:!!document.querySelector('dialog[open]')})){v.pause();return;}if(!v.getAttribute('src')){v.src=mobile.matches?'/videos/facility-mobile.mp4':'/videos/facility-hero.mp4';v.muted=true;}void v.play().catch(()=>{if(!disposed)setPlaying(false)});};sync.current=update;
 const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{visible=!!entries[0]?.isIntersecting&&entries[0].intersectionRatio>=.15;update()},{threshold:.15});observer?.observe(v);const overlays=new MutationObserver(update);overlays.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});const film=(e:Event)=>{filmOpen=!!(e as CustomEvent<boolean>).detail;update()};const sceneActivity=(e:Event)=>{const detail=(e as CustomEvent<{id:symbol;active:boolean}>).detail;if(detail.active)activeScenes.add(detail.id);else activeScenes.delete(detail.id);update()};document.addEventListener('rk-scene-activity',sceneActivity);document.addEventListener('rk-film-open',film);document.addEventListener('visibilitychange',update);mobile.addEventListener('change',update);connection?.addEventListener?.('change',update);update();return()=>{disposed=true;observer?.disconnect();overlays.disconnect();document.removeEventListener('rk-scene-activity',sceneActivity);document.removeEventListener('rk-film-open',film);document.removeEventListener('visibilitychange',update);mobile.removeEventListener('change',update);connection?.removeEventListener?.('change',update);v.pause();sync.current=()=>{}}},[config.videoMode]);
 const toggle=()=>{const v=video.current;if(!v)return;if(!v.paused){paused.current=true;v.pause();return}paused.current=false;manual.current=true;sync.current();};
 const held=useRef(false);
 const show=(index:number)=>{
  const el=row.current;
  held.current=true;
  if(!el)return;
  el.style.scrollSnapType='';
  el.style.scrollBehavior='';
  el.scrollTo({left:index*el.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  setPanel(index);
 };
 useEffect(()=>{
  const el=row.current;
  if(!el)return;
  let timer=0,frame=0,toward=1,settled=false;
  const home=()=>{if(!held.current&&!settled&&el.scrollLeft)el.scrollLeft=0;};
  const stop=()=>{held.current=true;window.clearTimeout(timer);cancelAnimationFrame(frame);el.style.scrollSnapType='';el.style.scrollBehavior='';};
  const glide=(to:number)=>{
   const from=el.scrollLeft;
   const start=performance.now();
   el.style.scrollSnapType='none';
   el.style.scrollBehavior='auto';
   const step=(now:number)=>{
    if(held.current)return;
    const t=Math.min(1,(now-start)/1600);
    const ease=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
    el.scrollLeft=from+(to-from)*ease;
    if(t<1)frame=requestAnimationFrame(step);
    else{el.style.scrollSnapType='';el.style.scrollBehavior='';}
   };
   frame=requestAnimationFrame(step);
  };
  const tick=()=>{
   if(held.current)return;
   if(document.hidden){timer=window.setTimeout(tick,800);return;}
   const max=el.scrollWidth-el.clientWidth;
   if(max<40){timer=window.setTimeout(tick,400);return;}
   const view=el.getBoundingClientRect();
   if(view.bottom<80||view.top>window.innerHeight-80){timer=window.setTimeout(tick,800);return;}
   settled=true;
   glide(toward?max:0);
   toward=toward?0:1;
   timer=window.setTimeout(tick,toward?7000:9000);
  };
  const mark=()=>{home();setPanel(el.scrollLeft>el.clientWidth/2?1:0);};
  const wheel=(e:WheelEvent)=>{
   const sideways=Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey;
   if(!sideways)return;
   const delta=e.shiftKey&&Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;
   if(!delta)return;
   const max=el.scrollWidth-el.clientWidth;
   const next=Math.min(max,Math.max(0,el.scrollLeft+delta));
   if(next===el.scrollLeft)return;
   stop();
   e.preventDefault();
   el.scrollLeft=next;
  };
  home();
  const settleFrame=requestAnimationFrame(home);
  const boot=window.setTimeout(home,0);
  const bootLate=window.setTimeout(home,320);
  timer=window.setTimeout(tick,2600);
  el.addEventListener('scroll',mark,{passive:true});
  el.addEventListener('wheel',wheel,{passive:false});
  el.addEventListener('pointerdown',stop);
  el.addEventListener('touchstart',stop,{passive:true});
  window.addEventListener('pageshow',home);
  return()=>{
   window.clearTimeout(timer);
   window.clearTimeout(boot);
   window.clearTimeout(bootLate);
   cancelAnimationFrame(frame);
   cancelAnimationFrame(settleFrame);
   el.removeEventListener('scroll',mark);
   el.removeEventListener('wheel',wheel);
   el.removeEventListener('pointerdown',stop);
   el.removeEventListener('touchstart',stop);
   window.removeEventListener('pageshow',home);
  };
 },[]);
 const first=config.headline,second=config.subheadline;
 const words=(s:string)=>s.split(' ').map((w,i)=><span className="facility-word" key={i}>{w}{' '}</span>);
 return <div className="hero-stage"><div className="hero-row" ref={row}><section id="facility-hero" className="hero facility-hero flagship-hero" ref={section} aria-label="RK Life Care manufacturing introduction" data-video-ready={loaded&&!failed} data-video-mode={config.videoMode}>
 <div className="wrap facility-hero-inner"><div className="facility-kicker"><span/> RK LIFE CARE INC <i/> MANUFACTURING / INDIA</div>
 <div className="facility-copy hero-copy"><div className="flagship-index">01 / Science. Precision. Possibilities.</div><h1 aria-label={`${first} ${second}`}><span aria-hidden="true">{words(first)}</span><em aria-hidden="true">{words(second)}</em></h1><p>{config.description}</p><div className="actions"><Link className="button" href={config.primaryHref}>{config.primaryLabel} <ArrowUpRight size={19}/></Link><Link className="button outline" href={config.secondaryHref}>{config.secondaryLabel} <ArrowRight size={18}/></Link></div><div className="flagship-discover">{homepage?.filmVisibility!=='hide'&&<a href="#corporate-film">Watch original film <ArrowUpRight size={15}/></a>}<a href="#scientific-visualization">Explore interactive 3D <ArrowUpRight size={15}/></a></div></div>
 <div className="flagship-stage"><div className="flagship-stage-label"><span>THE SCIENCE OF MANUFACTURING</span><span>01 — 28 SEC</span></div><div className="flagship-aperture"><div className="facility-media" aria-hidden="true"><img className="facility-poster" src={poster} srcSet={`${mobilePoster} 768w, ${poster} 1672w`} sizes="(max-width: 767px) 100vw, 55vw" alt="" width={1672} height={941} fetchPriority="high"/><video ref={video} className="facility-background" muted loop playsInline preload="none" onPlaying={()=>{setPlaying(true);setLoaded(true)}} onPause={()=>setPlaying(false)} onError={()=>{setFailed(true);setPlaying(false);paused.current=true}}/></div><button type="button" className="facility-video-toggle" aria-label={failed?'Background video unavailable':playing?'Pause background video':'Play background video'} onClick={toggle} disabled={failed}>{playing?<Pause size={18}/>:<Play size={18}/>}<span>{failed?'Video unavailable':playing?'Pause':'Play'}</span></button></div><div className="flagship-stage-caption"><span className="facility-credit">00:28</span><span>RK / 01</span></div></div>
 <div className="facility-hero-bottom"><span className="flagship-footnote">Human &amp; veterinary pharmaceutical portfolio</span></div></div>
 </section>
 <section className="hero-study" id="hero-study" aria-label="Scientific study"><div className="hero-study-copy"><p className="flagship-index">02 / The study</p><h2>Glass in motion.</h2></div><HeroField/></section></div><div className="hero-dots" role="group" aria-label="Choose a screen"><button type="button" aria-label="Film" aria-current={panel===0?'true':undefined} onClick={()=>show(0)}/><button type="button" aria-label="Study" aria-current={panel===1?'true':undefined} onClick={()=>show(1)}/></div></div>
}
