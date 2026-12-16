/** Decorative orbital mark. It is not a molecular diagram or a market map. */
export default function ScientificMark({className=''}:{className?:string}){
 return <svg className={'scientific-mark '+className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
  <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="1.2"/>
  <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="1"/>
  <ellipse cx="100" cy="100" rx="78" ry="26" stroke="currentColor" strokeWidth="1"/>
  <ellipse cx="100" cy="100" rx="26" ry="78" stroke="currentColor" strokeWidth="1"/>
  <path d="M22 100h156M100 22v156" stroke="currentColor" strokeWidth="1"/>
  <circle cx="100" cy="22" r="3.2" fill="currentColor"/>
  <circle cx="178" cy="100" r="3.2" fill="currentColor"/>
  <circle cx="100" cy="154" r="4" fill="currentColor"/>
 </svg>;
}
