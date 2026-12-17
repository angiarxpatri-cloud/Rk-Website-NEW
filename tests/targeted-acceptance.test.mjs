import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
test('locations hero no longer pairs light type with the light field',()=>{
 const brand=read('app/(public)/brand.css');
 const cinema=read('app/(public)/cinematic.css');
 assert.doesNotMatch(brand,/pagehero-our-locations\) :is\(h1/);
 assert.doesNotMatch(brand,/pagehero-infrastructure,\.rk-public \.pagehero-our-locations\{background:#eef4ec/);
 assert.match(cinema,/\.pagehero-our-locations\{background:#07140f;color:#f4faf2\}/);
 assert.match(read('app/(public)/[...slug]/page.tsx'),/Published sites only/);
});
test('gallery drops the internal module label and the padded empty band',()=>{
 const media=read('components/MediaCenter.tsx');
 assert.doesNotMatch(media,/MODULE 14/);
 assert.match(media,/MEDIA CENTER/);
 assert.match(media,/media-stage/);
 assert.match(media,/media-grid-few/);
 assert.match(media,/aria-label="Close media preview"/);
 assert.match(media,/ArrowLeft/);
});
test('unknown routes are not wrapped in a streaming loading boundary',()=>{
 assert.equal(existsSync(new URL('../app/(public)/loading.tsx',import.meta.url)),false);
 assert.equal(existsSync(new URL('../app/not-found.tsx',import.meta.url)),true);
 assert.match(read('app/(public)/[...slug]/page.tsx'),/if\(!page\)return notFound\(\)/);
});
test('product detail stays a labelled text listing with a conceptual mark',()=>{
 const visual=read('components/ProductVisual.tsx');
 assert.match(visual,/Verified photograph unavailable/);
 assert.match(visual,/not a photograph of this product/);
 assert.match(visual,/product-type-stage/);
 assert.doesNotMatch(visual,/ceftriaxone-sodium-for-injection-500mgg.webp/);
});
test('studio-glass stays on the cinematic hero and leaves the live vial poster',()=>{
 assert.match(read('components/CinematicHero.tsx'),/visual:'studio-glass'/);
 assert.match(read('components/SceneFrame.tsx'),/vial:'\/visuals\/glass-detail\.webp'/);
 assert.doesNotMatch(read('components/ScienceStudy.tsx'),/studio-glass/);
 assert.match(read('components/art-direction.ts'),/'products':'precision-studio'/);
});
test('exports hero is not the India mark used on global presence',()=>{
 const story=read('components/GlobalStory.tsx');
 assert.match(story,/global-export/);
 assert.match(story,/export-ledger/);
 assert.match(story,/No overseas destination is shown/);
 assert.match(story,/global-hero-mark/);
});
test('quality pages use distinct diagrams instead of the shared bench still',()=>{
 const story=read('components/QualityStory.tsx');
 assert.doesNotMatch(story,/control-bench|assurance-field|EditorialImage/);
 assert.match(story,/quality-concept-control/);
 assert.match(story,/quality-concept-assurance/);
 assert.match(story,/Not a photograph of RK Life Care equipment/);
});
