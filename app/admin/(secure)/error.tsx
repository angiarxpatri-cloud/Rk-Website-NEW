'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {startTransition} from 'react';
export default function AdminError({reset:recover}:{error:Error;reset:()=>void}){const router=useRouter();const reset=()=>startTransition(()=>{router.refresh();recover()});return <section className="ad-panel" role="alert"><h1>Workspace unavailable</h1><p>Try again. If an operation was interrupted, check the record before repeating it.</p><button className="ad-primary" onClick={reset}>Retry</button> <Link href="/admin/login">Sign in again</Link></section>}
