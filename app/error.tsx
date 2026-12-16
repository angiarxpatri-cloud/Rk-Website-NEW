'use client';
export default function ApplicationError({reset}:{error:Error;reset:()=>void}){return <main className="section"><div className="wrap qa-recovery" role="alert"><h1>Service temporarily unavailable</h1><p>Please try again. No internal diagnostic details are displayed.</p><button className="button" onClick={reset}>Retry</button></div></main>}
