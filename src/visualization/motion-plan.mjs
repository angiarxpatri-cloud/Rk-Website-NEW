// Controlled internal selectors only. No CMS-provided selectors or executable values.
export const MOTION_PLAN = Object.freeze([
 {id:'hero-words',selector:'.facility-word',mode:'words',trigger:'entry'},
 {id:'legacy-headline',selector:'.headline-word',mode:'words',trigger:'entry'},
 {id:'hero-support',selector:'.facility-copy > p, .facility-kicker, .flagship-stage-label',mode:'editorial',trigger:'entry'},
 {id:'film-aperture',selector:'.flagship-aperture .facility-media',mode:'mask',trigger:'entry'},
 {id:'internal-headline',selector:'.about-hero h1, .industrial-hero h1, .b2b-hero h1, .quality-hero h1, .global-hero h1, .pagehero h1',mode:'editorial',trigger:'entry'},
 {id:'identity-panels',selector:'.about-identity-mark, .industrial-index-rule',mode:'rule',trigger:'entry'},
 {id:'campaign',selector:'.ai-campaign-copy h2, .intro-copy h2, .quality-copy h2',mode:'editorial',trigger:'scroll'},
 {id:'section-headings',selector:'.section-head h2, .about-purpose-heading h2, .industrial-overview h2, .b2b-story .section h2, .quality-story .section h2, .global-story .section h2',mode:'editorial',trigger:'scroll'},
 {id:'portfolio',selector:'.portfolio-panel-copy .num, .home-service-no, .home-insight-index, .industrial-num, .b2b-number, .about-number, .chapter-step .num',mode:'index',trigger:'scroll'},
 {id:'credentials',selector:'.cert-record h2, .cert-record h3, .credential-row h3, .quality-journey summary',mode:'precision',trigger:'scroll'},
 {id:'gallery',selector:'.gallery-tile .editorial-image picture, .ai-campaign-art .editorial-image picture, .photo img, .chapter-image picture, .intro-visual .editorial-image picture',mode:'mask',trigger:'scroll'},
 {id:'chapters',selector:'.chapter-step h3, .industrial-chapters article h3, .b2b-ledger article h3, .quality-link-list a',mode:'precision',trigger:'scroll'},
 {id:'closing',selector:'#partnership h2, .about-partner h2, .industrial-partner h2, .b2b-partner h2, .quality-partner h2, .footer-statement',mode:'editorial',trigger:'scroll'}
]);
export const MOTION_MODES=Object.freeze(['auto','light','off']);
export const motionMode=value=>MOTION_MODES.includes(value)?value:'auto';
export const motionModeIssue=value=>value!==undefined&&value!==''&&!MOTION_MODES.includes(value)?'Motion mode must be auto, light or off.':null;
export function motionTier({reduced=false,desktop=false,saveData=false,cores=8,mode='auto'}={}) {
 return reduced||mode==='off'?'off':mode!=='light'&&desktop&&!saveData&&cores>=4?'full':'light';
}
export function revealPreset(mode,tier='full') {
 const light=tier==='light';
 switch(mode){
 case 'words':return {from:{y:light?5:12,opacity:.86},duration:light?.32:.62,stagger:light?.018:.045};
 case 'mask':return {from:light?{opacity:.94}:{clipPath:'inset(0 0 7% 0)'},duration:light?.32:.72,stagger:0};
 case 'rule':return {from:{scaleX:.75,transformOrigin:'left center',opacity:.85},duration:light?.3:.56,stagger:0};
 case 'index':return {from:{x:light?3:9,opacity:.85},duration:light?.26:.45,stagger:0};
 case 'precision':return {from:{opacity:.92,y:light?2:5},duration:light?.24:.42,stagger:0};
 default:return {from:{y:light?5:12,opacity:.88},duration:light?.32:.58,stagger:0};
 }
}
export function shouldSuspendScroll({hidden=false,dialogOpen=false,focusedEditable=false}={}){return hidden||dialogOpen||focusedEditable;}
