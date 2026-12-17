import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {homeEditorial,homeEditorialIssue,homeVisual} from '../src/homepage-policy.mjs';
import {heroIssue} from '../src/hero-policy.mjs';
import {modules,allowed} from '../src/cms/policy.mjs';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('approved homepage visual presets default to the current site and reject scripts',()=>{
 const defaults={transition:'curtain',theme:'brand',scene:'auto',showFilm:true,showQuality:true,showScience:true,showMolecular:true,showGlobal:true,showRecord:true};
 assert.deepEqual(homeVisual({}),defaults);
 assert.deepEqual(homeVisual({transitionPreset:'fade',themePreset:'paper',sceneMode:'static'}),{...defaults,transition:'fade',theme:'paper',scene:'static'});
 assert.equal(homeVisual({transitionPreset:'<script>'}).transition,'curtain');
 assert.ok(heroIssue({transitionPreset:'javascript:alert(1)'}));
 assert.ok(heroIssue({themePreset:'#000'}));
 assert.ok(heroIssue({sceneMode:'shader'}));
 assert.equal(heroIssue({transitionPreset:'instant',themePreset:'paper',sceneMode:'static'}),null);
 assert.equal(homeVisual({filmVisibility:'hide',scienceVisibility:'show'}).showFilm,false);
 assert.equal(homeVisual({filmVisibility:'hide'}).showScience,true);
 assert.ok(homeEditorialIssue({recordVisibility:'script'}));
});

test('homepage controls stay on the existing singleton and viewers cannot edit them',()=>{
 for(const field of ['filmVisibility','transitionPreset','themePreset','sceneMode'])assert.ok(modules.homepage.fields.includes(field));
 assert.equal(allowed('viewer','homepage','edit'),false);
 assert.equal(allowed('editor','homepage','publish'),false);
 assert.match(read('components/admin/ContentEditor.tsx'),/transitionPreset/);
 assert.match(read('app/(public)/layout.tsx'),/data-scene=\{visual\.scene\}/);
 assert.match(read('components/motion/HeroField.tsx'),/scene==='static'/);
 assert.match(read('app/(public)/page.tsx'),/visual\.showFilm&&<CorporateFilm\/>/);
});
