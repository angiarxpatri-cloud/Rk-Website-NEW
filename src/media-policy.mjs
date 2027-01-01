import {safeContentUrl} from './security/policy.mjs';
// Known film-frame directories are retired. This does not identify re-uploaded copies under opaque IDs.
export function retiredFilmImage(value){
 if(typeof value!=="string"||!value)return false;
 try{const u=new URL(value,"https://local.invalid");let p=u.pathname;for(let i=0;i<4;i++){const decoded=decodeURIComponent(p);if(decoded===p)break;p=decoded;}p=p.replaceAll("\\","/").toLowerCase();return /(?:^|\/)images\/facility(?:\/|$)/.test(p)||/(?:^|\/)images\/posters\/facility-(?:hero|film)(?:-[a-z0-9-]+)?\.(?:webp|png|jpe?g|avif)$/.test(p);}catch{return false;}
}
export const publicImage=value=>retiredFilmImage(value)?undefined:value;

/** Generated advertising art must enter through its explicitly assigned placement, not evidence fields. */
export function publicEvidenceImage(value){
 const safe=publicImage(value);if(!safe||typeof safe!=="string")return undefined;
 try{let p=new URL(safe,"https://local.invalid").pathname;for(let i=0;i<4;i++){const next=decodeURIComponent(p);if(next===p)break;p=next;}if(/(?:^|\/)images\/ai-generated(?:\/|$)/i.test(p.replaceAll("\\","/")))return undefined;}catch{return undefined;}
 return safe;
}

/** Product evidence must not be substituted with known conceptual artwork. Opaque CMS IDs still require review. */
export function productEvidenceImage(value){
 const safe=publicEvidenceImage(value);if(!safe||!safeContentUrl(safe))return undefined;
 try{let p=decodeURIComponent(new URL(safe,'https://local.invalid').pathname).toLowerCase();if(/(?:^|\/)(?:visuals|3d|images\/posters)(?:\/|$)/.test(p)||p.includes('ceftriaxone-sodium-for-injection-500mgg'))return undefined;}catch{return undefined;}
 return safe;
}

/** All current generated campaign images are source-assigned, not freely assignable CMS media. */
export function cmsMediaWarning(value){
 if(!value||typeof value!=="string")return undefined;
 if(retiredFilmImage(value))return "Video-extracted stills are retired. Select an authorized original image instead.";
 if(!publicEvidenceImage(value))return "Generated campaign artwork is reserved for its registered visual placement; it cannot be assigned through this CMS field.";
 return undefined;
}
export const CMS_IMAGE_FIELDS=Object.freeze(["image","facilityImage","seoImage"]);
export function contentMediaWarning(module,value){
 if(module==='products'&&value?.image&&!productEvidenceImage(value.image))return "image: Select an authorized product photograph; known conceptual, mismatched or retired imagery is not product evidence.";
 if(module==='products'&&value?.gallery){const views=String(value.gallery).split(/[\s,]+/).filter(Boolean);if(views.length>12||views.some(v=>!productEvidenceImage(v)))return "gallery: List up to 12 authorized product photographs, one path per line.";}
 for(const key of [...CMS_IMAGE_FIELDS,...(module==="certifications"?["url"]:[])]){
  const warning=cmsMediaWarning(value?.[key]);if(warning)return `${key}: ${warning}`;
 }
 return undefined;
}
