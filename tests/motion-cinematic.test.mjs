import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('hero study is real geometry and does not take over the film scheduler',()=>{
 const field=read('components/motion/HeroField.tsx');
 const scene=read('components/motion/HeroFieldScene.tsx');
 assert.match(scene,/sphereGeometry/);
 assert.match(scene,/torusGeometry/);
 assert.match(scene,/capsuleGeometry/);
 assert.match(scene,/Canvas/);
 assert.doesNotMatch(field,/rk-scene-activity',\s*\{/);
 assert.match(field,/prefers-reduced-motion/);
 assert.match(field,/webglcontextlost/);
 assert.match(read('components/FacilityHero.tsx'),/<HeroField\/>/);
});

test('route motion stays non-blocking and globe still refuses unsupported connections',()=>{
 const shell=read('components/motion/CinematicShell.tsx');
 const css=read('app/(public)/motion-system.css');
 assert.match(shell,/pointer-events:none|route-curtain/);
 assert.match(css,/pointer-events:none/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(read('app/(public)/template.tsx'),/route-stage/);
 assert.match(read('components/Motion.tsx'),/<CinematicShell\/>/);
 assert.match(read('components/Motion.tsx'),/anchors:false,autoRaf:false/);
 assert.equal((read('components/Motion.tsx').match(/new Lenis/g)||[]).length,1);
 assert.doesNotMatch(read('components/GlobeScene.tsx'),/<Line|\barc\b/);
 assert.match(read('components/GlobeScene.tsx'),/frameloop="demand"/);
 assert.match(read('components/GlobeScene.tsx'),/torusGeometry/);
});
