// Module 11: trusted, local scene presets. No arbitrary CMS shader or asset loading.
export const STUDIO_PRESETS=Object.freeze({
 home:{label:'Pharmaceutical studio',headline:'Glass in motion.',description:'Three unbranded vial forms, rounded glass shoulders and metallic closures.',radius:2.25,light:'exhibition'},
 product:{label:'Product exhibition',headline:'Explore glass form.',description:'Conceptual clear, amber and dry-powder vial studies; not actual product packaging.',radius:2.05,light:'bright'},
 molecule:{label:'Molecular study',headline:'Connections in focus.',description:'An abstract glass network, not a verified chemical structure.',radius:1.85,light:'dark'},
 about:{label:'Corporate science',headline:'Connected by science.',description:'Architectural glass and abstract interconnected forms.',radius:2.1,light:'corporate'},
 industrial:{label:'Precision engineering',headline:'Glass. Metal. Precision.',description:'Metallic rings and glass on a conceptual display, not actual machinery.',radius:2.2,light:'industrial'},
 business:{label:'Business solutions',headline:'Forms of collaboration.',description:'An unbranded vial and carton display, not actual commercial packaging.',radius:2.2,light:'exhibition'},
 quality:{label:'Optical science',headline:'Precision in focus.',description:'Glass and abstract optical rings, not a testing method or laboratory instrument.',radius:2.1,light:'bright'},
 globe:{label:'Geographic illustration',headline:'A world of connections.',description:'Decorative Earth illustration; locations do not establish export markets.',radius:1.75,light:'dark'}
});
export const MODEL_OPTIONS=Object.freeze(['clear','amber','powder']);
export const VIAL_PROFILE_REFINED=Object.freeze([[0,-1.44],[.45,-1.44],[.59,-1.43],[.68,-1.41],[.73,-1.37],[.76,-1.31],[.77,-1.23],[.77,.65],[.765,.76],[.75,.86],[.71,.96],[.64,1.035],[.53,1.11],[.43,1.18],[.39,1.25],[.39,1.34],[.42,1.35],[.43,1.39],[.42,1.43],[.33,1.43],[.325,1.35],[.33,1.27],[.37,1.19],[.47,1.1],[.59,1.02],[.66,.93],[.69,.82],[.69,-1.20],[.67,-1.25],[.62,-1.29],[.51,-1.31],[0,-1.32]].map(p=>Object.freeze(p)));
export function angleDelta(from,to){return Math.atan2(Math.sin(to-from),Math.cos(to-from));}
export function framingDistance(distance,radius,aspect,fov=42,zoom=1){const a=Math.max(.25,aspect||1),t=Math.tan(fov*Math.PI/360),fit=radius/(t*Math.min(a,1));return Math.max(distance/zoom,fit*1.08/Math.min(zoom,1.12));}
export function glassPreset(tier,variant='clear'){const amber=variant==='amber';return tier==='lightweight'?{color:amber?'#a86b2f':'#cde1d9',transmission:0,transparent:true,opacity:.58,roughness:.24,thickness:.12,ior:1.46,envMapIntensity:1,depthWrite:false}:{color:amber?'#b77d3e':'#edf8f2',transmission:.94,transparent:false,opacity:1,roughness:tier==='high'?.065:.12,thickness:.13,ior:1.46,envMapIntensity:1.15,depthWrite:true};}
export function studioQuality(base,device={},degraded=false){const low=degraded||device.width<1024||device.cores<=4||device.memory<=4;const high=!low&&device.cores>=8&&device.memory>=8;return {...base,tier:low?'lightweight':high?'high':'balanced',dpr:low?1:base.dpr,segments:low?32:base.segments,environment:low?64:base.environment,shadow:low?64:base.shadow,transmission:low?128:base.transmission};}
// Conservative sustained-frame threshold; not a GPU measurement by itself.
export function slowWindow(samples){return samples.length>=60&&samples.slice(-60).filter(x=>Number.isFinite(x)&&x>.042).length>=48;}
