import {validateRuntime,databaseConfig} from '../src/backend/config.mjs';
import {resolve} from 'node:path';
import {access} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
export function deploymentConfig(env,expected,root){
 if(!['staging','production'].includes(expected)||env.RK_ENV!==expected||env.NODE_ENV!=='production')throw Error('Deployment environment mismatch');
 if(env.MONGODB_DB!==`rklifecare_${expected}`||env.CMS_ENABLED!=='true')throw Error('Dedicated CMS database required');
 const cfg=databaseConfig(env);const uri=new URL(cfg.uri);
 if(uri.protocol!=='mongodb:'||!['127.0.0.1','localhost'].includes(uri.hostname)||uri.port!=='27017'||uri.pathname!==`/${cfg.name}`||!uri.username||!uri.password||uri.searchParams.get('authSource')!==cfg.name)throw Error('Dedicated authenticated loopback MongoDB URI required');
 if(!env.SITE_URL?.startsWith('https://')||env.SITE_URL!==env.ADMIN_ORIGIN)throw Error('Matching HTTPS origins required');
 if(expected==='staging'&&(env.SEO_INDEXING!=='false'||env.SMTP_ENABLED!=='false'||new URL(env.SITE_URL).hostname==='rklifecare.com'||new URL(env.SITE_URL).hostname==='www.rklifecare.com'))throw Error('Staging must be noindex, email disabled, separate hostname');
 if(expected==='production'&&env.SITE_URL!=='https://rklifecare.com')throw Error('Canonical production origin required');
 if(env.ENQUIRY_FILE_FALLBACK==='true')throw Error('File fallback prohibited');
 if(resolve(env.CMS_MEDIA_DIR||'.')!==resolve(root,'shared','private'))throw Error('Use dedicated shared private storage');
 if(env.RK_ADMIN_PASSWORD||env.RK_ADMIN_EMAIL)throw Error('Remove bootstrap credentials from runtime config');
 validateRuntime(env);return cfg;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{if(![22,24].includes(Number(process.versions.node.split('.')[0])))throw Error('Use a supported, staging-tested Node 22 or 24 LTS');deploymentConfig(process.env,process.argv[2],process.argv[3]);await access(process.env.CMS_MEDIA_DIR);console.log('Deployment configuration: PASS (database connectivity separate)')}catch{console.error('Deployment configuration rejected. Check environment, origin, private storage and dedicated database.');process.exitCode=1}}
