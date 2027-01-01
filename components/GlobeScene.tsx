'use client';
import {Suspense,useEffect,useRef,type ReactNode} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {useTexture} from '@react-three/drei';
import * as THREE from 'three';
import type {SceneProps} from './SceneFrame';
import {SceneMotion,FirstFrame} from './SceneMotion';

const point=(lat:number,lon:number,r=1.62)=>{const a=lat*Math.PI/180,b=lon*Math.PI/180;return new THREE.Vector3(r*Math.cos(a)*Math.cos(b),r*Math.sin(a),-r*Math.cos(a)*Math.sin(b));};
type Market={id:string;name:string;latitude:number;longitude:number;relationship:string};

function Turntable({playing,focus,children}:{playing:boolean;focus:string;children:ReactNode}){
 const ref=useRef<THREE.Group>(null);
 const {invalidate}=useThree();
 useEffect(()=>{if(ref.current&&focus){ref.current.rotation.y=0;invalidate();}},[focus,invalidate]);
 useFrame((_,delta)=>{
  if(!playing||!ref.current)return;
  ref.current.rotation.y+=Math.min(delta,.05)*.16;
  invalidate();
 });
 return <group ref={ref}>{children}</group>;
}

function Marker({market,selected}:{market:Market;selected:boolean}){
 const ref=useRef<THREE.Mesh>(null);
 const hot=useRef(false);
 const {invalidate}=useThree();
 useFrame((_,delta)=>{
  const mesh=ref.current;if(!mesh)return;
  const target=selected?1.55:hot.current?1.3:1;
  const next=THREE.MathUtils.damp(mesh.scale.x,target,8,Math.min(delta,.05));
  mesh.scale.setScalar(next);
  if(Math.abs(next-target)>.01)invalidate();
 });
 return <mesh ref={ref} position={point(market.latitude,market.longitude,1.64)} onPointerOver={event=>{event.stopPropagation();hot.current=true;invalidate();}} onPointerOut={()=>{hot.current=false;invalidate();}}>
  <sphereGeometry args={[selected ? 0.052 : 0.032, 12, 12]}/>
  <meshBasicMaterial color={selected?'#ffffff':market.relationship==='export-market'?'#d5edbb':'#94c4a6'}/>
 </mesh>;
}

function World({markets,selected,view,quality,onReady,onSlow}:SceneProps&{markets:Market[];selected:string}){
 const g=useRef<THREE.Group>(null);
 const texture=useTexture('/3d/earth-land.webp');
 texture.colorSpace=THREE.SRGBColorSpace;
 // The stored land mask runs east to west; mirror it so the globe reads west to east.
 texture.wrapS=THREE.RepeatWrapping;texture.repeat.x=-1;texture.offset.x=1;
 return <><color attach="background" args={['#102d23']}/><ambientLight intensity={.85}/><directionalLight position={[3,4,4]} intensity={2}/><directionalLight position={[-4,0,-3]} color="#93d6ae" intensity={.8}/><group ref={g}><Turntable playing={view.playing&&!view.story} focus={selected}><mesh><sphereGeometry args={[1.6,quality.segments,quality.segments/2]}/><meshStandardMaterial map={texture} roughness={.58} metalness={.06}/></mesh>{markets.map(market=><Marker key={market.id} market={market} selected={market.id===selected}/>)}<mesh rotation={[Math.PI/2.15,.4,0]}><torusGeometry args={[1.92,.01,8,64]}/><meshBasicMaterial color="#b7e7c4" transparent opacity={.45}/></mesh></Turntable><mesh><sphereGeometry args={[1.68,quality.segments,quality.segments/2]}/><meshBasicMaterial color="#80c79d" transparent opacity={.09} side={THREE.BackSide} depthWrite={false}/></mesh></group><SceneMotion view={view} group={g} distance={5.55} baseYaw={0} radius={1.75} spin={false} onSlow={onSlow}/><FirstFrame onReady={onReady}/></>;
}

export default function GlobeScene(props:SceneProps&{markets:Market[];selected:string}){
 return <div className="rendered-scene is-ready"><Canvas frameloop="demand" dpr={props.quality.dpr} camera={{position:[0,0,5.55],fov:43}}><Suspense fallback={null}><World {...props}/></Suspense></Canvas></div>;
}
