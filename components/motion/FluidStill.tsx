'use client';
import {useEffect,useRef,useState} from 'react';
import EditorialImage,{type Visual} from '../EditorialImage';
import {effectsTier} from '../../src/visualization/effects-tier.mjs';

const vert='attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}';
const frag='precision mediump float;uniform sampler2D uImage;uniform float uTime;uniform vec2 uPointer;varying vec2 vUv;void main(){vec2 p=uPointer;float d=distance(vUv,p);vec2 dir=normalize(vUv-p+0.0001);float ripple=sin(d*28.0-uTime*2.0)*smoothstep(0.42,0.0,d)*0.012;vec4 color=texture2D(uImage,vUv+dir*ripple);gl_FragColor=vec4(color.rgb+smoothstep(0.4,0.0,d)*0.06,color.a);}';

function tier(){
 const mode=document.querySelector('.rk-public')?.getAttribute('data-motion-mode')||'auto';
 const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;
 return effectsTier({reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,mode,cores:navigator.hardwareConcurrency||4,saveData:!!connection?.saveData,fine:matchMedia('(pointer:fine)').matches,width:window.innerWidth});
}

export default function FluidStill({visual}:{visual:Visual}){
 const host=useRef<HTMLDivElement>(null);
 const [state,setState]=useState<'static'|'live'|'fallback'>('static');
 useEffect(()=>{
  const root=host.current;
  if(!root)return;
  let frame=0;
  let running=false;
  let disposed=false;
  let failed=false;
  let seen=false;
  const resources:{gl?:WebGLRenderingContext;canvas?:HTMLCanvasElement;destroy?:()=>void}={};
  const destroy=()=>{
   cancelAnimationFrame(frame);
   running=false;
   resources.destroy?.();
   resources.destroy=undefined;
   resources.canvas?.remove();
   resources.canvas=undefined;
   resources.gl=undefined;
  };
  const start=()=>{
   if(disposed||running||failed||!seen||document.hidden)return;
   const level=tier();
   if(level==='off'||level==='light'||document.querySelector('[data-hero-field="live"] canvas')){setState('static');return;}
   const img=root.querySelector('img');
   if(!img||!img.complete||!img.naturalWidth){img?.addEventListener('load',start,{once:true});return;}
   const canvas=document.createElement('canvas');
   canvas.className='fluid-canvas';
   canvas.setAttribute('aria-hidden','true');
   const width=Math.min(480,Math.max(2,Math.round(root.clientWidth||480)));
   const height=Math.max(2,Math.round(width*(img.naturalHeight/img.naturalWidth)));
   canvas.width=width;
   canvas.height=height;
   const gl=canvas.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power'});
   if(!gl){failed=true;setState('fallback');return;}
   const compile=(type:number,source:string)=>{
    const shader=gl.createShader(type);
    if(!shader)throw new Error('shader');
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){const log=gl.getShaderInfoLog(shader)||'shader';gl.deleteShader(shader);throw new Error(log);}
    return shader;
   };
   try{
    const program=gl.createProgram();
    if(!program)throw new Error('program');
    gl.attachShader(program,compile(gl.VERTEX_SHADER,vert));
    gl.attachShader(program,compile(gl.FRAGMENT_SHADER,frag));
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'link');
    const buffer=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,'aPos');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const texture=gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.useProgram(program);
    gl.uniform1i(gl.getUniformLocation(program,'uImage'),0);
    const timeLoc=gl.getUniformLocation(program,'uTime');
    const pointerLoc=gl.getUniformLocation(program,'uPointer');
    const pointer={x:.5,y:.5};
    const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();pointer.x=(e.clientX-r.left)/Math.max(r.width,1);pointer.y=1-(e.clientY-r.top)/Math.max(r.height,1);};
    canvas.addEventListener('pointermove',move);
    const fit=()=>{
     const box=img.getBoundingClientRect(),outer=root.getBoundingClientRect();
     const scale=Math.min(box.width/img.naturalWidth,box.height/img.naturalHeight);
     const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
     Object.assign(canvas.style,{inset:'auto',width:w+'px',height:h+'px',left:(box.left-outer.left+(box.width-w)/2)+'px',top:(box.top-outer.top+(box.height-h)/2)+'px'});
    };
    fit();
    window.addEventListener('resize',fit);
    root.appendChild(canvas);
    resources.canvas=canvas;
    resources.gl=gl;
    running=true;
    setState('live');
    const started=performance.now();
    const draw=(now:number)=>{
     if(!running||document.hidden)return;
     gl.viewport(0,0,canvas.width,canvas.height);
     gl.uniform1f(timeLoc,(now-started)/1000);
     gl.uniform2f(pointerLoc,pointer.x,pointer.y);
     gl.drawArrays(gl.TRIANGLES,0,6);
     frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);
    resources.destroy=()=>{
     running=false;
     canvas.removeEventListener('pointermove',move);
     window.removeEventListener('resize',fit);
     gl.deleteTexture(texture);
     gl.deleteBuffer(buffer);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
   }catch{
    failed=true;
    resources.destroy?.();
    resources.destroy=undefined;
    canvas.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    setState('fallback');
   }
  };
  const stop=()=>{destroy();if(!disposed&&!failed)setState('static');};
  const io=new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;if(seen&&!document.hidden)start();else stop();},{threshold:.4});
  io.observe(root);
  const retry=()=>{if(seen&&!document.hidden)start();};
  window.addEventListener('scroll',retry,{passive:true});
  const onVis=()=>{if(document.hidden)stop();else retry();};
  document.addEventListener('visibilitychange',onVis);
  return()=>{disposed=true;io.disconnect();window.removeEventListener('scroll',retry);document.removeEventListener('visibilitychange',onVis);destroy();};
 },[]);
 return <div ref={host} className="fluid-still" data-fluid={state}><EditorialImage visual={visual}/></div>;
}
