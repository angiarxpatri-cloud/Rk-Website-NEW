'use client';
import {useRouter} from 'next/navigation';
import {startTransition} from 'react';
export default function ApplicationError({reset:recover}:{error:Error;reset:()=>void}){const router=useRouter();const reset=()=>startTransition(()=>{router.refresh();recover()});return <main className="section"><div className="wrap qa-recovery" role="alert"><h1>Service temporarily unavailable</h1><p>Please try again. No internal diagnostic details are displayed.</p><button className="button" onClick={reset}>Retry</button></div></main>}
