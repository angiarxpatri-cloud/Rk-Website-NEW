'use client';
import dynamic from 'next/dynamic';
import {Component,type ReactNode,useEffect,useRef,useState} from 'react';
import ScientificMark from './ScientificMark';

const Scene=dynamic(()=>import('./HeroFieldScene'),{ssr:false});

class FieldBoundary extends Component<{children:ReactNode;onFail:()=>void},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 componentDidCatch(){this.props.onFail();}
 render(){return this.state.failed?null:this.props.children;}
}

function webglAvailable(){
 try{
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2')||canvas.getContext('webgl');
  if(!gl)return false;
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return true;
 }catch{return false;}
}

export default function HeroField(){
 const host=useRef<HTMLDivElement>(null);
 const [mode,setMode]=useState<'pending'|'off'|'svg'|'webgl'>('pending');
 const [simplified,setSimplified]=useState(false);
 const playing=true;
 const [visible,setVisible]=useState(true);
 const [hidden,setHidden]=useState(false);
 const [yielded,setYielded]=useState(false);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{
  const reduce=matchMedia('(max-width:1179px)');
  const assess=()=>{
   const root=document.querySelector('.rk-public');
   const motion=root?.getAttribute('data-motion-mode');
   const scene=root?.getAttribute('data-scene');
   const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;
   const cores=navigator.hardwareConcurrency||4;
   if(motion==='off'){setMode('off');return;}
   if(motion==='light'||scene==='static'){setMode('svg');return;}
   setSimplified(reduce.matches||cores<8||window.innerWidth<1280);
   setMode(!!connection?.saveData||cores<=2||!webglAvailable()?'svg':'webgl');
  };
  let idle=0,timer=0;
  if(typeof window.requestIdleCallback==='function')idle=window.requestIdleCallback(assess,{timeout:700});
  else timer=window.setTimeout(assess,1);
  reduce.addEventListener('change',assess);
  return()=>{reduce.removeEventListener('change',assess);if(idle)window.cancelIdleCallback(idle);if(timer)window.clearTimeout(timer);};
 },[]);
 useEffect(()=>{
  const node=host.current;
  if(!node||mode!=='webgl')return;
  const io=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.08});
  io.observe(node);
  const onVis=()=>setHidden(document.hidden);
  document.addEventListener('visibilitychange',onVis);
  const activity=(e:Event)=>setYielded(!!(e as CustomEvent<{active:boolean}>).detail?.active);
  document.addEventListener('rk-scene-activity',activity);
  const lost=(e:Event)=>{e.preventDefault();setFailed(true);};
  node.addEventListener('webglcontextlost',lost,true);
  return()=>{io.disconnect();document.removeEventListener('visibilitychange',onVis);document.removeEventListener('rk-scene-activity',activity);node.removeEventListener('webglcontextlost',lost,true);};
 },[mode]);
 if(mode==='off'||mode==='pending')return null;
 const live=mode==='webgl'&&!failed&&!yielded&&visible&&!hidden;
 return <div className="hero-field" data-hero-field={failed?'fallback':live?'live':'svg'} ref={host}>
  {live?<FieldBoundary onFail={()=>setFailed(true)}><Scene playing={playing} simplified={simplified}/></FieldBoundary>:<ScientificMark className="hero-field-fallback"/>}
 </div>;
}
