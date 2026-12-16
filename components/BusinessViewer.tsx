'use client';
import dynamic from 'next/dynamic';import SceneFrame from './SceneFrame';
const BusinessScene=dynamic(()=>import('./BusinessScene'),{ssr:false});
export default function BusinessViewer(){return <SceneFrame kind="vial" preset="business" textFallback>{props=><BusinessScene {...props}/>}</SceneFrame>}
