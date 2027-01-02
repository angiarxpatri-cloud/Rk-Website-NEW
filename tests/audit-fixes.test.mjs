import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articleBlocks,publicBlog,relatedArticles} from '../src/editorial-policy.mjs';
import {csv} from '../src/cms/csv.mjs';
import {newsletterIssue} from '../src/newsletter-policy.mjs';
import {publicNavTarget} from '../src/qa-policy.mjs';
import {itemSEO} from '../src/seo/policy.mjs';
import {staticData} from '../src/seo/inventory.mjs';
import {searchIndex} from '../src/backend/public-search.mjs';
import {prepareLead} from '../src/backend/enquiry.mjs';
import {allowed,portalModules} from '../src/cms/policy.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const data=staticData(JSON.parse(read('content/site.json')));

test('article heading ids stay unique when generated suffixes collide',()=>{
 const ids=articleBlocks('## Intro\n## Intro\n## Intro 2\n## Intro').map(b=>b.id);
 assert.equal(new Set(ids).size,ids.length);
});
test('blog images reach the public article and social metadata',()=>{
 const blog=publicBlog({...data.blogs[0],image:'/api/media/00000000-0000-0000-0000-000000000000'});
 assert.ok(blog.image);
 assert.equal(publicBlog({...data.blogs[0],image:'/visuals/laboratory.webp'}).image,undefined);
 assert.equal(itemSEO('blog/'+blog.slug,{...data,blogs:[blog]},[blog.title,blog.summary]).image,blog.image);
});
test('related articles match topics regardless of letter case',()=>{
 const a={slug:'a',category:'Quality'},b={slug:'b',category:'quality'};
 assert.deepEqual(relatedArticles([a,b],a).map(x=>x.slug),['b']);
});
test('CSV exports dates as ISO strings',()=>{
 assert.match(csv([{at:new Date('2026-01-02T03:04:05Z')}],['at']),/2026-01-02T03:04:05\.000Z/);
});
test('newsletter rejects non-string email values',()=>{
 assert.ok(newsletterIssue({email:['a@example.com'],consent:true}));
});
test('navigation targets accept a site URL with a trailing slash',()=>{
 assert.equal(publicNavTarget('/products',new Set(['/products']),'http://127.0.0.1:3040/'),true);
});
test('careers search keeps the Careers page and every vacancy',()=>{
 const row=searchIndex({...data,careers:[{title:'Analyst'},{title:'Chemist'}]}).find(r=>r.url==='/careers');
 assert.equal(row.title,'Careers');
 assert.match(row.description,/Analyst, Chemist/);
});
test('stored leads drop the honeypot and request key',()=>{
 const lead=prepareLead({website:'',requestKey:'k',name:'A'},{});
 assert.equal('website' in lead,false);
 assert.equal('requestKey' in lead,false);
});
test('every admin portal module is viewable by the super admin',()=>{
 for(const m of portalModules)assert.ok(allowed('super_admin',m,'view'),m);
});
test('admin portal includes every content module and the super-admin operations pages',async()=>{
 const {modules}=await import('../src/cms/policy.mjs');
 for(const m of Object.keys(modules))assert.ok(portalModules.includes(m),m);
 for(const m of ['pages','testimonials','careers','notifications','roles','audit-logs','health','backups'])assert.ok(portalModules.includes(m),m);
 assert.equal(allowed('editor','pages','view'),true);
 assert.equal(allowed('editor','health','view'),false);
 assert.equal(allowed('sales','notifications','view'),true);
 assert.equal(allowed('website_admin','careers','publish'),true);
});
test('admin lists use page headlines instead of singleton keys',()=>{
 const editor=read('components/admin/ContentEditor.tsx');
 assert.match(editor,/qaHeadline/);
 assert.match(editor,/manufacturingHeadline/);
 assert.match(editor,/office/);
 assert.match(editor,/recordLabel\(r\.draft,r\.key\)/);
 assert.match(read('components/admin/Operations.tsx'),/Quotations by intended destination/);
 assert.match(read('components/admin/Inbox.tsx'),/New quotation request/);
 assert.match(read('components/admin/ContentEditor.tsx'),/function fieldLabel/);
 assert.match(read('components/admin/ContentEditor.tsx'),/Company contact details/);
 assert.match(read('components/admin/Operations.tsx'),/Filter loaded quotations by service/);
});
test('admin labels timestamps and permission matrix stay readable',async()=>{
 const {recordCountLabel,actorLabel,formatWhen,roleLabel,publicStatusLabel,workerIsStale}=await import('../src/cms/admin-display.mjs');
 assert.equal(recordCountLabel(1),'1 record loaded');
 assert.equal(recordCountLabel(5),'5 records loaded');
 assert.equal(roleLabel('super_admin'),'Super Admin');
 assert.equal(actorLabel('bootstrap-super-admin'),'RK Life Care administrator');
 assert.equal(formatWhen('2026-12-30T09:42:00.000Z'),'2026-12-30 09:42 UTC');
 assert.equal(publicStatusLabel('certifications',{publicVisibility:'yes'}),'Live snapshot');
 assert.equal(publicStatusLabel('certifications',{publicVisibility:'no'}),'Published, hidden from public register');
 assert.equal(publicStatusLabel('products',{name:'A'}),'Live snapshot');
 assert.equal(workerIsStale('2026-12-29T12:18:43.328Z', Date.parse('2027-01-01T09:00:00.000Z')),true);
 assert.equal(workerIsStale('2027-01-01T08:55:00.000Z', Date.parse('2027-01-01T09:00:00.000Z')),false);
 assert.match(read('components/admin/ContentEditor.tsx'),/\(\[A-Za-z\]\)\(\\d\+\)/);
 assert.match(read('app/admin/(secure)/[module]/page.tsx'),/Permission matrix/);
 assert.match(read('app/admin/(secure)/[module]/page.tsx'),/matrixModules/);
 assert.match(read('app/admin/admin.css'),/ad-toolbar span/);
 assert.match(read('app/admin/(secure)/dashboard/page.tsx'),/Live readiness/);
 assert.match(read('components/admin/ContentEditor.tsx'),/different reviewer/);
 assert.match(read('components/admin/Operations.tsx'),/separate Compliance reviewer/);
 assert.match(read('app/api/ready/route.ts'),/privateRoot\(process\.env\.CMS_MEDIA_DIR,true\)/);
 assert.match(read('instrumentation.ts'),/privateRoot\(process\.env\.CMS_MEDIA_DIR,true\)/);
 assert.match(read('components/admin/AdminLogin.tsx'),/PasswordField/);
 assert.match(read('components/admin/PasswordField.tsx'),/Show password/);
 assert.match(read('components/admin/PasswordField.tsx'),/Hide password/);
});
