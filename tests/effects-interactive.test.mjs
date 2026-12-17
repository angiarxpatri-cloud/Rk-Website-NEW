import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {effectsTier} from '../src/visualization/effects-tier.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('effect tiers follow motion, pointer, width and device capacity',()=>{
 assert.equal(effectsTier({reduced:true}),'high');
 assert.equal(effectsTier({mode:'off'}),'off');
 assert.equal(effectsTier({mode:'light'}),'light');
 assert.equal(effectsTier({saveData:true}),'light');
 assert.equal(effectsTier({fine:false}),'light');
 assert.equal(effectsTier({width:390}),'light');
 assert.equal(effectsTier({cores:2}),'light');
 assert.equal(effectsTier({cores:4,width:1200}),'balanced');
 assert.equal(effectsTier({cores:8,width:1440,fine:true}),'high');
});

test('hero study keeps real geometry and adds compiled shader surfaces',()=>{
 const scene=read('components/motion/HeroFieldScene.tsx');
 assert.match(scene,/ShaderMaterial/);
 assert.match(scene,/gl_FragColor/);
 assert.match(scene,/capsuleGeometry/);
 assert.match(scene,/aSeed/);
 assert.doesNotMatch(read('components/motion/HeroField.tsx'),/rk-scene-activity',\s*\{/);
});

test('image distortion stays off certificates and the cursor does not replace the pointer',()=>{
 const still=read('components/motion/FluidStill.tsx');
 assert.match(still,/texture2D/);
 assert.match(still,/WEBGL_lose_context/);
 assert.match(read('components/Manufacturing.tsx'),/<FluidStill visual="manufacturing"\/>/);
 assert.doesNotMatch(read('components/QualityStory.tsx'),/FluidStill/);
 assert.doesNotMatch(read('components/InteractionCursor.tsx'),/cursor:\s*none/);
 assert.match(read('components/InteractionCursor.tsx'),/prefers-reduced-motion/);
 assert.match(read('components/InteractionCursor.tsx'),/Play video/);
});

test('manufacturing navigation and product motion use published records only',()=>{
 const flow=read('components/motion/ProcessFlow.tsx');
 assert.match(flow,/not a photograph of machinery/);
 assert.match(read('components/Manufacturing.tsx'),/data\.manufacturing\.map/);
 assert.match(read('components/ProductRail.tsx'),/p\.categoryKey===category/);
 assert.match(read('components/ProductRail.tsx'),/ArrowRight/);
 assert.match(read('components/Enquiry.tsx'),/r\.ok&&typeof j\.reference==='string'/);
 assert.doesNotMatch(read('components/GlobeScene.tsx'),/<Line|\barc\b/);
 assert.equal((read('components/Motion.tsx').match(/new Lenis/g)||[]).length,1);
});
