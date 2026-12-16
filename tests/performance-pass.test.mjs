import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const header=read('components/Header.tsx');
const css=read('app/(public)/mobile-experience.css');
const hero=read('components/motion/HeroField.tsx');
const film=read('components/FacilityHero.tsx');

test('search UI is loaded only after the dialog is requested',()=>{
 assert.match(header,/dynamic\(\(\)=>import\('\.\/Search'\)/);
 assert.doesNotMatch(header,/import Search from/);
 assert.match(header,/searchReady&&<Search/);
});

test('small screens drop the header blur and the cursor layer is not permanent',()=>{
 assert.match(css,/backdrop-filter:none/);
 assert.match(css,/\.interaction-cursor\[hidden\]\{will-change:auto\}/);
});

test('scroll motion starts only after the page marks itself hydrated',()=>{
 assert.match(read('components/PageReady.tsx'),/data-page-ready/);
 assert.match(read('components/Motion.tsx'),/data-page-ready/);
 assert.match(read('components/motion/CinematicShell.tsx'),/if\(root\.querySelector\('\.intro-copy h2'\)\)/);
 assert.match(read('app/(public)/page.tsx'),/<PageReady\/>/);
});

test('hero WebGL stays a separate client chunk and the film is not preloaded',()=>{
 assert.match(hero,/dynamic\(\(\)=>import\('\.\/HeroFieldScene'\)/);
 assert.match(film,/preload="none"/);
 assert.doesNotMatch(film,/preload="auto"/);
});
