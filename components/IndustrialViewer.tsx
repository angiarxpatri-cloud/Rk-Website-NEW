'use client';
import dynamic from 'next/dynamic';import SceneFrame from './SceneFrame';
const IndustrialScene=dynamic(()=>import('./IndustrialScene'),{ssr:false});
export default function IndustrialViewer(){return <SceneFrame kind="vial" preset="industrial" textFallback>{props=><IndustrialScene {...props}/>}</SceneFrame>}
