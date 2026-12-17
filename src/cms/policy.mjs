import {GLOBAL_FIELDS} from '../global-policy.mjs';
import {QUALITY_FIELDS,CERT_FIELDS} from '../quality-policy.mjs';
import {INDUSTRIAL_FIELDS} from '../industrial-policy.mjs';
import {ABOUT_FIELDS} from '../about-policy.mjs';
import {safeContentUrl} from '../security/policy.mjs';
export const modules = {
 products:{label:'Products',fields:['name','slug','categoryKey','category','strength','displayOrder','image','genericName','brandName','composition','dosageForm','packaging','description','source','sourceCategory','review','seoTitle','seoDescription','seoImage','seoIndex'],required:['name','slug','categoryKey','category'],sensitive:true},
 'product-categories':{label:'Product categories',fields:['name','slug','description','image','seoTitle','seoDescription','seoImage','seoIndex'],required:['name','slug'],sensitive:true},
 services:{label:'Services',fields:['name','slug','description','detail','displayOrder','featured','faqQuestion','faqAnswer','image','seoTitle','seoDescription','seoImage','seoIndex'],required:['name','slug','description'],sensitive:true},
 industrial:{label:'Manufacturing & infrastructure pages',fields:[...INDUSTRIAL_FIELDS],required:[...INDUSTRIAL_FIELDS],sensitive:true,single:true},
 manufacturing:{label:'Manufacturing',fields:['name','slug','description','image','seoTitle','seoDescription','seoImage','seoIndex'],required:['name','slug','description'],sensitive:true},
 pages:{label:'Pages',fields:['title','slug','description','body','seoTitle','seoDescription','seoImage','seoIndex'],required:['title','slug','body'],sensitive:true},
 about:{label:'About Us',fields:[...ABOUT_FIELDS,'seoTitle','seoDescription','seoIndex'],required:[...ABOUT_FIELDS],sensitive:true,single:true},
 homepage:{label:'Homepage',fields:['headline','subheadline','intro','heroDescription','primaryLabel','secondaryLabel','primaryHref','secondaryHref','videoMode','motionMode','introHeading','servicesHeading','partnershipHeading','partnershipDescription','insightsVisibility','faqVisibility','filmVisibility','qualityVisibility','scienceVisibility','molecularVisibility','globalVisibility','recordVisibility','transitionPreset','themePreset','sceneMode','seoTitle','seoDescription','seoImage','seoIndex'],required:['headline','subheadline','heroDescription'],sensitive:true,single:true},
 blogs:{label:'Blogs',fields:['title','slug','summary','body','date','author','category','source','image','status','publishAt','subtitle','tags','articleType','featured','reviewEvidence','seoTitle','seoDescription','seoImage','seoIndex'],required:['title','slug','summary','category'],sensitive:true},
 quality:{label:'Quality assurance & control',fields:[...QUALITY_FIELDS],required:[...QUALITY_FIELDS],sensitive:true,single:true},
 certifications:{label:'Certifications',fields:[...CERT_FIELDS],required:['name','note'],sensitive:true},
 faqs:{label:'FAQs',fields:['question','answer'],required:['question','answer'],sensitive:true},
 testimonials:{label:'Testimonials',fields:['name','company','designation','body','image'],required:['name','body'],sensitive:true},
 gallery:{label:'Gallery',fields:['title','image','description','classification','provenance','mediaKind','category','displayOrder','alt'],required:['title','image'],sensitive:true},
 careers:{label:'Careers',fields:['title','slug','department','location','employmentType','experience','qualification','body','deadline'],required:['title','slug','body'],sensitive:true},
 'global-presence':{label:'Global market records',fields:['name','countryCode','latitude','longitude','description','source','relationship','verification','verificationDate','markerVisibility','displayOrder'],required:['name','countryCode','latitude','longitude','relationship','verification','markerVisibility'],sensitive:true},
 'global-business':{label:'Global business page',fields:GLOBAL_FIELDS,required:GLOBAL_FIELDS,sensitive:true,single:true},
 navigation:{label:'Navigation',fields:['name','href','group','description','displayOrder'],required:['name','href'],sensitive:true},
 seo:{label:'SEO',fields:['title','description'],required:['title','description'],single:true},
 settings:{label:'Company settings',fields:['office','factory','phone','phone2','email','facilityImage'],required:['office','factory','phone','phone2','email'],sensitive:true,single:true}
};
export const roles=['super_admin','website_admin','editor','compliance','sales','viewer'];
export const portalModules=['homepage','about','products','product-categories','services','manufacturing','industrial','quality','certifications','blogs','faqs','gallery','global-presence','global-business','navigation','settings','seo','enquiries','quotes','media','users','profile'];
const content=Object.keys(modules);const editorial=content.filter(m=>!['settings','seo','navigation','certifications','global-presence'].includes(m));
export function allowed(role,module,action){if(!roles.includes(role)||!['view','create','edit','submit','approve','publish','archive','restore','export'].includes(action))return false;if(role==='super_admin')return Object.hasOwn(modules,module)||['dashboard','profile','enquiries','quotes','media','users','roles','audit-logs','backups','notifications','health'].includes(module);if(module==='notifications')return ['sales','website_admin'].includes(role)&&['view','edit'].includes(action);if(module==='health')return false;if(module==='dashboard'||module==='profile')return action==='view';if(module==='audit-logs'||module==='users'||module==='roles'||module==='backups')return false;if(['enquiries','quotes'].includes(module))return ['sales','website_admin'].includes(role)&&['view','edit','export'].includes(action);if(module==='media')return ['website_admin','editor'].includes(role)&&['view','create'].includes(action);if(!content.includes(module))return false;if(role==='viewer')return action==='view';if(role==='compliance')return ['view','approve'].includes(action);if(role==='editor')return editorial.includes(module)&&['view','create','edit','submit'].includes(action);if(role==='website_admin')return !['settings','seo'].includes(module)&&['view','create','edit','submit','publish','archive','restore','export'].includes(action);return false}
export function transition(state,action,sensitive,actorIsAuthor){if(action==='edit'&&state!=='archived')return 'draft';if(action==='submit'&&state==='draft')return 'pending';if(action==='approve'&&state==='pending'&&(!sensitive||!actorIsAuthor))return 'approved';if(action==='publish'&&state==='approved')return 'published';if(action==='archive'&&state!=='archived')return 'archived';if(action==='restore'&&state==='archived')return 'draft';return null}
export const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const safeUrl=safeContentUrl;
