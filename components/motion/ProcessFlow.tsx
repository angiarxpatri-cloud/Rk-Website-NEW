/** Navigation for published manufacturing capabilities. Not a drawing of company equipment. */
export default function ProcessFlow({steps}:{steps:{name:string;slug:string}[]}){
 if(!steps.length)return null;
 return <nav className="process-flow" aria-label="Manufacturing capabilities">
  <svg className="process-flow-line" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path d="M1 4 H99"/></svg>
  <ol>{steps.map((step,index)=><li key={step.slug}><a href={'#capability-'+step.slug}><span>{String(index+1).padStart(2,'0')}</span>{step.name}</a></li>)}</ol>
  <p>Published capabilities. This path is a navigation aid, not a photograph of machinery.</p>
 </nav>;
}
