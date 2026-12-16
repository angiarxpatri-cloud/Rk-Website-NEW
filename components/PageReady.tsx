'use client';
import {useEffect} from 'react';
/** Signals that this page's server HTML has hydrated, so motion can touch it. */
export default function PageReady(){
 useEffect(()=>{document.documentElement.setAttribute('data-page-ready','');document.dispatchEvent(new Event('rk-page-ready'));return()=>document.documentElement.removeAttribute('data-page-ready')},[]);
 return null;
}
