'use client';
import {useEffect,useMemo,useRef} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import * as THREE from 'three';

function seeded(count:number){
 const values:number[]=[];
 let s=17;
 for(let i=0;i<count;i++){s=(s*16807)%2147483647;values.push((s-1)/2147483646);}
 return values;
}

function Study({playing,simplified}:{playing:boolean;simplified:boolean}){
 const group=useRef<THREE.Group>(null);
 const yaw=useRef(.4);
 const pointer=useRef({x:0,y:0});
 const scroll=useRef(0);
 const {gl}=useThree();
 useEffect(()=>{
  const el=gl.domElement;
  const move=(e:PointerEvent)=>{
   const r=el.getBoundingClientRect();
   pointer.current.x=((e.clientX-r.left)/Math.max(r.width,1)-.5)*2;
   pointer.current.y=((e.clientY-r.top)/Math.max(r.height,1)-.5)*2;
  };
  const leave=()=>{pointer.current.x=0;pointer.current.y=0;};
  el.addEventListener('pointermove',move);
  el.addEventListener('pointerleave',leave);
  const section=document.getElementById('facility-hero');
  let frame=0;
  const onScroll=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!section)return;const r=section.getBoundingClientRect();scroll.current=Math.min(1,Math.max(0,-r.top/Math.max(r.height,1)));});};
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame);};
 },[gl]);
 const nodes=useMemo(()=>{
  const count=simplified?8:14;
  return Array.from({length:count},(_,i)=>{
   const t=i/count*Math.PI*2;
   return new THREE.Vector3(Math.cos(t)*1.2,Math.sin(t*2)*.42,Math.sin(t)*1.2);
  });
 },[simplified]);
 const bonds=useMemo(()=>{
  const positions:number[]=[];
  nodes.forEach((a,i)=>{const b=nodes[(i+1)%nodes.length];positions.push(a.x,a.y,a.z,b.x,b.y,b.z);});
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  return geometry;
 },[nodes]);
 const particles=useMemo(()=>{
  const count=simplified?0:36;
  const rand=seeded(count*3);
  const geometry=new THREE.BufferGeometry();
  const arr=new Float32Array(count*3);
  for(let i=0;i<count;i++){arr[i*3]=(rand[i*3]-.5)*4.2;arr[i*3+1]=(rand[i*3+1]-.5)*2.8;arr[i*3+2]=(rand[i*3+2]-.5)*3.2;}
  geometry.setAttribute('position',new THREE.BufferAttribute(arr,3));
  return geometry;
 },[simplified]);
 const helix=useMemo(()=>Array.from({length:simplified?8:16},(_,i)=>{
  const t=i/(simplified?8:16)*Math.PI*3;
  return [Math.cos(t)*.52,(i/(simplified?8:16)-.5)*2.15,Math.sin(t)*.52] as [number,number,number];
 }),[simplified]);
 useEffect(()=>()=>{bonds.dispose();particles.dispose();},[bonds,particles]);
 useFrame((_,delta)=>{
  const g=group.current;if(!g)return;
  const dt=Math.min(delta,.05);
  if(playing)yaw.current+=dt*.22;
  g.rotation.y=THREE.MathUtils.damp(g.rotation.y,yaw.current+pointer.current.x*.5,4,dt);
  g.rotation.x=THREE.MathUtils.damp(g.rotation.x,pointer.current.y*.25+scroll.current*.4,4,dt);
  g.position.y=THREE.MathUtils.damp(g.position.y,-scroll.current*.3,4,dt);
 });
 return <group ref={group}>
  <ambientLight intensity={.55}/>
  <directionalLight position={[3,4,4]} intensity={2.1} color="#f4fff8"/>
  <directionalLight position={[-3,-1,-2]} intensity={.8} color="#8fd0a8"/>
  <mesh rotation={[Math.PI/2.2,.2,0]}><torusGeometry args={[1.85,.012,8,48]}/><meshBasicMaterial color="#b7e7c4" transparent opacity={.55}/></mesh>
  {!simplified&&<mesh rotation={[.4,0,Math.PI/2]}><torusGeometry args={[1.35,.008,6,40]}/><meshBasicMaterial color="#e7f6ea" transparent opacity={.35}/></mesh>}
  <lineSegments geometry={bonds}><lineBasicMaterial color="#d5efe0" transparent opacity={.7}/></lineSegments>
  {nodes.map((n,i)=><mesh key={i} position={n}><sphereGeometry args={[i%4===0?.16:.1,12,12]}/><meshStandardMaterial color={i%4===0?'#edf8f1':'#9dceaf'} roughness={.22} metalness={.08}/></mesh>)}
  {helix.map((p,i)=><mesh key={'h'+i} position={p}><sphereGeometry args={[.045,8,8]}/><meshStandardMaterial color="#f4fff8" roughness={.3}/></mesh>)}
  {!simplified&&<mesh position={[.15,-.05,.2]} rotation={[.2,.4,0]}><capsuleGeometry args={[.22,.7,6,12]}/><meshStandardMaterial color="#d7efe4" roughness={.18} metalness={.04} transparent opacity={.42}/></mesh>}
  {particles.getAttribute('position').count>0&&<points geometry={particles}><pointsMaterial color="#d7f5e2" size={.03} transparent opacity={.8} depthWrite={false}/></points>}
 </group>;
}

export default function HeroFieldScene({playing,simplified}:{playing:boolean;simplified:boolean}){
 return <Canvas className="hero-field-canvas" frameloop={playing?'always':'demand'} dpr={simplified?[1,1]:[1,1.35]} camera={{position:[0,0,4.4],fov:42}} gl={{alpha:false,antialias:!simplified,powerPreference:'default',failIfMajorPerformanceCaveat:false}} onCreated={({gl})=>gl.setClearColor('#07140f',1)}>
  <Study playing={playing} simplified={simplified}/>
 </Canvas>;
}
