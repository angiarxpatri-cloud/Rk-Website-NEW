import type {Visual} from './EditorialImage';
/** Semantic assignment by route, not list index. Original published images still take priority. */
const routeVisuals:Record<string,Visual>={
 'about-us':'precision-studio','manufacturing':'sample-tray','dry-injection-manufacturing':'supply-cleanroom',
 'generic-product-manufacturing':'supply-fill','injection-manufacturer-in-india':'supply-inspect',
 'veterinary-injection-manufacturing':'supply-podium','human-dry-injection':'glass-detail',
 'veterinary-dry-injection':'veterinary-study','products':'precision-studio','services':'partnership-study',
 'third-party-pharma-manufacturing-in-india':'sample-tray','private-label-pharmaceutical-manufacturing-in-india':'packaging-study',
 'pharma-contract-manufacturing-in-india':'partnership-study','pharma-exports-from-india':'export-study',
 'pcd-pharma-franchise-in-india':'portfolio','certificate':'optical-study','quality-assurance':'optical-study',
 'infrastructure':'laboratory','gallery':'manufacturing','our-locations':'export-study','contact-us':'partnership-study',
 'careers':'laboratory','blog':'molecular-study'
};
export function visualFor(path:string,fallback:Visual='glass-detail'):Visual{return routeVisuals[path.replace(/^\//,'')]||fallback;}
