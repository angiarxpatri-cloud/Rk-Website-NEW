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

const fieldVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;
const fieldFragment=`precision mediump float;uniform float uTime;uniform vec2 uPointer;varying vec2 vUv;
void main(){vec2 uv=vUv-0.5;float r=length(uv);float wave=sin(r*24.0-uTime*1.25);
float ripple=smoothstep(0.04,0.0,abs(length(uv-uPointer*0.22)-fract(uTime*0.11)*0.5));
vec3 color=vec3(0.028,0.078,0.055)+vec3(0.45,0.72,0.58)*(0.07+wave*0.045+ripple*0.32);
gl_FragColor=vec4(color,1.0);}`;
const pointVertex=`uniform float uTime;uniform vec2 uPointer;attribute float aSeed;
void main(){vec3 p=position;vec2 target=vec2(uPointer.x,-uPointer.y)*1.2;float dist=distance(p.xy,target);
p.xy+=(target-p.xy)*exp(-dist*0.9)*0.32;p.y+=sin(uTime*0.7+aSeed*6.28318)*0.05;
vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(36.0/-mv.z,1.5,7.0);gl_Position=projectionMatrix*mv;}`;
const pointFragment=`precision mediump float;void main(){float d=length(gl_PointCoord-0.5);if(d>0.5)discard;gl_FragColor=vec4(0.86,0.96,0.9,smoothstep(0.5,0.08,d));}`;
const glassVertex=`varying vec3 vNormal;varying vec3 vView;void main(){vNormal=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const glassFragment=`precision mediump float;varying vec3 vNormal;varying vec3 vView;void main(){float fresnel=pow(1.0-max(dot(normalize(vNormal),normalize(vView)),0.0),2.3);vec3 color=mix(vec3(0.62,0.84,0.74),vec3(0.94,0.98,0.96),fresnel);gl_FragColor=vec4(color,0.22+fresnel*0.5);}`;

function Study({playing,simplified}:{playing:boolean;simplified:boolean}){
 const group=useRef<THREE.Group>(null);
 const yaw=useRef(.4);
 const born=useRef(0);
 const pointer=useRef({x:0,y:0});
 const scroll=useRef(0);
 const {gl,camera}=useThree();
 const fieldMat=useMemo(()=>new THREE.ShaderMaterial({vertexShader:fieldVertex,fragmentShader:fieldFragment,uniforms:{uTime:{value:0},uPointer:{value:new THREE.Vector2()}},depthWrite:false}),[]);
 const pointMat=useMemo(()=>new THREE.ShaderMaterial({vertexShader:pointVertex,fragmentShader:pointFragment,uniforms:{uTime:{value:0},uPointer:{value:new THREE.Vector2()}},transparent:true,depthWrite:false}),[]);
 const glassMat=useMemo(()=>new THREE.ShaderMaterial({vertexShader:glassVertex,fragmentShader:glassFragment,transparent:true,depthWrite:false}),[]);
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
  return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame);fieldMat.dispose();pointMat.dispose();glassMat.dispose();};
 },[gl,fieldMat,pointMat,glassMat]);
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
  const count=simplified?16:42;
  const rand=seeded(count*4);
  const geometry=new THREE.BufferGeometry();
  const arr=new Float32Array(count*3);
  const seeds=new Float32Array(count);
  for(let i=0;i<count;i++){arr[i*3]=(rand[i*3]-.5)*4.2;arr[i*3+1]=(rand[i*3+1]-.5)*2.8;arr[i*3+2]=(rand[i*3+2]-.5)*3.2;seeds[i]=rand[i*3+3];}
  geometry.setAttribute('position',new THREE.BufferAttribute(arr,3));
  geometry.setAttribute('aSeed',new THREE.BufferAttribute(seeds,1));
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
  if(playing){yaw.current+=dt*.22;born.current=Math.min(1,born.current+dt*.8);}
  g.rotation.y=THREE.MathUtils.damp(g.rotation.y,yaw.current+pointer.current.x*.5,4,dt);
  g.rotation.x=THREE.MathUtils.damp(g.rotation.x,pointer.current.y*.25+scroll.current*.45,4,dt);
  g.position.y=THREE.MathUtils.damp(g.position.y,-scroll.current*.3,4,dt);
  const scale=.78+born.current*.22+scroll.current*.06;
  g.scale.setScalar(THREE.MathUtils.damp(g.scale.x,scale,4,dt));
  const view=camera as THREE.PerspectiveCamera;
  view.position.z=THREE.MathUtils.damp(view.position.z,4.4-scroll.current*.65,3,dt);
  const time=fieldMat.uniforms.uTime.value+dt;
  fieldMat.uniforms.uTime.value=time;
  fieldMat.uniforms.uPointer.value.set(pointer.current.x,pointer.current.y);
  pointMat.uniforms.uTime.value=time;
  pointMat.uniforms.uPointer.value.copy(fieldMat.uniforms.uPointer.value as THREE.Vector2);
  const el=gl.domElement;
  el.dataset.shaderPrograms=String(gl.info.programs?.length||0);
  el.dataset.cameraZ=view.position.z.toFixed(3);
  el.dataset.pointerX=pointer.current.x.toFixed(3);
 });
 return <group ref={group}>
  <ambientLight intensity={.45}/>
  <hemisphereLight args={['#e7f6ea','#0c2418',.45]}/>
  <directionalLight position={[3,4,4]} intensity={2.1} color="#f4fff8"/>
  <directionalLight position={[-3,-1,-2]} intensity={.7} color="#8fd0a8"/>
  <mesh position={[0,0,-1.7]} material={fieldMat}><planeGeometry args={[7.4,4.4]}/></mesh>
  <mesh rotation={[Math.PI/2.2,.2,0]}><torusGeometry args={[1.85,.012,8,48]}/><meshBasicMaterial color="#b7e7c4" transparent opacity={.55}/></mesh>
  {!simplified&&<mesh rotation={[.4,0,Math.PI/2]}><torusGeometry args={[1.35,.008,6,40]}/><meshBasicMaterial color="#e7f6ea" transparent opacity={.35}/></mesh>}
  <lineSegments geometry={bonds}><lineBasicMaterial color="#d5efe0" transparent opacity={.7}/></lineSegments>
  {nodes.map((n,i)=><mesh key={i} position={n}><sphereGeometry args={[i%4===0?.16:.1,12,12]}/><meshStandardMaterial color={i%4===0?'#edf8f1':'#9dceaf'} roughness={.22} metalness={.18}/></mesh>)}
  {helix.map((p,i)=><mesh key={'h'+i} position={p}><sphereGeometry args={[.045,8,8]}/><meshStandardMaterial color="#f4fff8" roughness={.3} metalness={.12}/></mesh>)}
  {!simplified&&<mesh position={[.15,-.05,.2]} rotation={[.2,.4,0]} material={glassMat}><capsuleGeometry args={[.22,.7,6,12]}/></mesh>}
  <points geometry={particles} material={pointMat}/>
 </group>;
}

export default function HeroFieldScene({playing,simplified}:{playing:boolean;simplified:boolean}){
 return <Canvas className="hero-field-canvas" frameloop={playing?'always':'demand'} dpr={simplified?[1,1]:[1,1.35]} camera={{position:[0,0,4.4],fov:42}} gl={{alpha:false,antialias:!simplified,powerPreference:'default',failIfMajorPerformanceCaveat:false}} onCreated={({gl})=>gl.setClearColor('#07140f',1)}>
  <Study playing={playing} simplified={simplified}/>
 </Canvas>;
}
