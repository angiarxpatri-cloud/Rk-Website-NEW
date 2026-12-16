import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('mobile menu moves focus inside the dialog and Escape closes it from the header',()=>{
 const h=read('components/Header.tsx');
 assert.match(h,/mobile\.current\?\.showModal\(\)/);
 assert.match(h,/aria-label="Close menu"\]'\)\?\.focus\(\)/);
 assert.match(h,/if\(mobile\.current\?\.open\)\{mobile\.current\.close\(\)/);
 assert.match(h,/mobileTrigger\.current\?\.focus\(\)/);
});
test('short landscape phones do not force a full-height hero, and fields stay at 16px',()=>{
 const c=read('app/(public)/mobile-experience.css');
 assert.match(c,/max-height:520px/);
 assert.match(c,/\.rk-public \.facility-hero\{min-height:0\}/);
 assert.match(c,/font-size:16px/);
});
