'use client';
import dynamic from 'next/dynamic';import SceneFrame from './SceneFrame';
const VialScene=dynamic(()=>import('./VialScene'),{ssr:false});
export default function Vial({textFallback=false}:{textFallback?:boolean}){return <SceneFrame kind="vial" preset={textFallback?'product':'home'} textFallback={textFallback}>{props=><VialScene {...props}/>}</SceneFrame>}
