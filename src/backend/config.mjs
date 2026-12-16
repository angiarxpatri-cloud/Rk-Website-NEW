// Server-only configuration. Never import from a client component.
import {isAbsolute,resolve,relative,sep} from 'node:path';
const safeDb=/^(rklifecare_(production|test|staging|restore)|rk_lifecare(?:_test|_staging|_restore)?)$/;
export function databaseConfig(env=process.env){
 const name=env.MONGODB_DB;const production=env.NODE_ENV==='production';const purpose=env.RK_ENV||'development';
 if(!['development','test','staging','production'].includes(purpose))throw Error('Invalid RK_ENV');
 if(!name||!safeDb.test(name))throw Error('Use an isolated RK Life Care database name.');
 const prod=/^(rklifecare_production|rk_lifecare)$/.test(name);
 if(purpose==='production'&&(!production||!prod))throw Error('Production mode requires production runtime and dedicated production database.');
 if(prod&&(!production||purpose!=='production'))throw Error('Production database refused outside production runtime.');
 if(purpose==='test'&&!/(?:_test|_restore)$/.test(name))throw Error('Test requires an isolated test database.');
 if(purpose==='staging'&&!name.endsWith('_staging'))throw Error('Staging requires a staging database.');
 const uri=purpose==='test'?env.MONGODB_TEST_URI:env.MONGODB_URI;
 if(!uri||!/^mongodb(?:\+srv)?:\/\//.test(uri))throw Error('MongoDB URI is missing or invalid.');
 return {name,uri};
}
export function storagePath(value,root=process.cwd()){if(!value||!isAbsolute(value))throw Error('Absolute private storage path required.');const rel=relative(resolve(root),resolve(value));if(!rel||(rel!=='..'&&!rel.startsWith('..'+sep)&&!isAbsolute(rel)))throw Error('Storage must be outside the application directory.');return resolve(value)}
export function smtpConfig(env=process.env){if(env.SMTP_ENABLED!=='true')return null;const port=Number(env.SMTP_PORT||587);if(env.RK_ENV!=='production'&&!env.SMTP_TEST_RECIPIENT)throw Error('Non-production SMTP requires a test recipient.');if(!env.SMTP_HOST||!env.SMTP_FROM||!env.SMTP_USER||!env.SMTP_PASSWORD||![465,587].includes(port))throw Error('SMTP configuration incomplete.');return {host:env.SMTP_HOST,port,secure:port===465,requireTLS:port!==465,auth:{user:env.SMTP_USER,pass:env.SMTP_PASSWORD},connectionTimeout:15000,greetingTimeout:15000,socketTimeout:30000,tls:{rejectUnauthorized:true}}}
export function validateRuntime(env=process.env){if(env.CMS_ENABLED==='true'||env.ENQUIRY_ENABLED==='true'){if(env.CMS_ENABLED==='true')databaseConfig(env);if(env.RK_ENV==='production'&&env.ENQUIRY_ENABLED==='true'&&env.CMS_ENABLED!=='true')throw Error('Production enquiries require the database CMS.');if(env.CMS_ENABLED==='true'&&env.CMS_MEDIA_DIR)storagePath(env.CMS_MEDIA_DIR);for(const key of ['SITE_URL','ADMIN_ORIGIN']){const u=new URL(env[key]||'http://localhost:3000');if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('Invalid application origin');if(env.RK_ENV==='production'&&u.protocol!=='https:')throw Error('Production requires HTTPS origins');}if(new URL(env.SITE_URL||'http://localhost:3000').origin!==new URL(env.ADMIN_ORIGIN||env.SITE_URL||'http://localhost:3000').origin)throw Error('Admin and public origins must match for this deployment.');}smtpConfig(env)}
