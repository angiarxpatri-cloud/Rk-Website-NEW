// Published corporate editorial copy. Defaults paraphrase the company's About Us page.
export const ABOUT_DEFAULTS=Object.freeze({
 headline:'Driven by science.', subheadline:'Defined by commitment.',
 introduction:'RK Life Care Inc manufactures and exports dry injectable pharmaceuticals for human and veterinary healthcare, with its corporate office in Rohini, New Delhi, and manufacturing and research facility in Jhajjar, Haryana.',
 mission:'To make dependable, affordable pharmaceutical products accessible to patients and healthcare partners, supporting health and well-being.',
 vision:'To earn international recognition for pharmaceutical quality, innovation and a positive contribution to healthcare outcomes.',
 quality:'Prioritize quality and compliance throughout production.',
 innovation:'Pursue continuous improvement in research and manufacturing.',
 integrity:'Apply ethical practices in business and partnerships.',
 customerSuccess:'Build long-term relationships through trust and performance.',
 commitment:'We welcome distributors and pharmaceutical businesses to discuss reliable supply, manufacturing services and export collaboration.'
});
export const ABOUT_FIELDS=Object.freeze(Object.keys(ABOUT_DEFAULTS));
const limit=k=>['headline','subheadline'].includes(k)?100: ['introduction','commitment'].includes(k)?1000:600;
export function aboutIssue(value={}){for(const k of ABOUT_FIELDS){if(typeof value?.[k]!=='string'||!value[k].trim()||value[k].trim().length>limit(k))return `${k} must contain 1–${limit(k)} characters.`;}return null;}
export function aboutEditorial(value){return Object.fromEntries(ABOUT_FIELDS.map(k=>{const v=value?.[k];return [k,typeof v==='string'&&v.trim()&&v.trim().length<=limit(k)?v.trim():ABOUT_DEFAULTS[k]]}));}
