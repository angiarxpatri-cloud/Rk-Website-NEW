import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mediaCatalog,filterMedia,CORPORATE_FILM} from '../src/media-center.mjs';
import {shouldPublish} from '../src/editorial-schedule.mjs';
import {newsletterIssue,tokenMatches,unsubscribeToken} from '../src/newsletter-policy.mjs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
test('media center always offers the preserved corporate film and rejects unsafe gallery rows',()=>{
 const items=mediaCatalog([{title:'Lab still',image:'javascript:alert(1)',classification:'facility-original',provenance:'not eligible'},{title:'Authorized bench',image:'/api/media/abc-123',classification:'facility-original',provenance:'Approved original photo from company asset register',displayOrder:'2',alt:'Authorized laboratory bench'}]);
 assert.equal(items[0].src,CORPORATE_FILM);
 assert.equal(items.some(item=>String(item.source).startsWith('javascript:')),false);
 assert.equal(items.find(item=>item.title==='Authorized bench').order,2);
 assert.equal(filterMedia(items,{q:'bench',category:'facility'}).length,1);
 assert.match(read('components/MediaCenter.tsx'),/Retry film/);
 assert.match(read('app/(public)/[...slug]/page.tsx'),/MediaCenter/);
});
test('scheduled articles publish only after review and the publish time',()=>{
 const draft={status:'scheduled',publishAt:'2026-12-20T09:00',body:'Reviewed text',date:'2026-12-20',source:'https://rklifecare.com/blog/example',reviewEvidence:'Editor reviewed the original source.'};
 assert.equal(shouldPublish({module:'blogs',state:'approved',draft},new Date('2026-12-20T09:05:00Z')),true);
 assert.equal(shouldPublish({module:'blogs',state:'approved',draft},new Date('2026-12-20T08:00:00Z')),false);
 assert.equal(shouldPublish({module:'blogs',state:'draft',draft},new Date('2026-12-21T00:00:00Z')),false);
 assert.match(read('scripts/backend-worker.mjs'),/publishDueArticles/);
});
test('newsletter consent and unsubscribe tokens fail closed',()=>{
 assert.match(newsletterIssue({email:'person@example.com',consent:false}),/Consent/);
 assert.equal(newsletterIssue({email:'person@example.com',consent:true}),null);
 const token=unsubscribeToken('person@example.com','test-secret');
 assert.equal(tokenMatches('person@example.com',token,'test-secret'),true);
 assert.equal(tokenMatches('other@example.com',token,'test-secret'),false);
});
test('design tokens are declared for public pages',()=>{
 const css=read('app/(public)/design-system.css');
 for(const token of ['--color-action','--space-md','--bp-phone','--bp-tablet','--bp-desktop','--shadow-card','--motion-fast'])assert.match(css,new RegExp(token));
 assert.match(read('app/(public)/brand.css'),/@import "\.\/design-system\.css"/);
});
