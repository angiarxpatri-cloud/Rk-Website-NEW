'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {startTransition} from 'react';
import PageReady from '../../components/PageReady';
export default function PublicError({reset:recover}:{error:Error;reset:()=>void}){const router=useRouter();const reset=()=>startTransition(()=>{router.refresh();recover()});return <section className="section"><PageReady/><div className="wrap qa-recovery" role="alert"><p className="eyebrow">Temporary service interruption</p><h1>This page could not load.</h1><p>Please retry or return to the homepage. If the problem continues, contact the company directly.</p><div className="actions"><button className="button" onClick={reset}>Try again</button><Link className="button outline" href="/">Home</Link></div></div></section>}
