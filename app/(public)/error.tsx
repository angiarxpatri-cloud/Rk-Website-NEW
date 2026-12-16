'use client';
import Link from 'next/link';
export default function PublicError({reset}:{error:Error;reset:()=>void}){return <section className="section"><div className="wrap qa-recovery" role="alert"><p className="eyebrow">Temporary service interruption</p><h1>This page could not load.</h1><p>Please retry or return to the homepage. If the problem continues, contact the company directly.</p><div className="actions"><button className="button" onClick={reset}>Try again</button><Link className="button outline" href="/">Home</Link></div></div></section>}
