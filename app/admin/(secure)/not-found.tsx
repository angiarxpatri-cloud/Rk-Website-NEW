import Link from 'next/link';
export default function AdminNotFound(){return <section className="ad-panel" role="alert"><h1>Module not found</h1><p>This administration page is unavailable, or this account cannot open it.</p><p><Link href="/admin/dashboard">Back to overview</Link></p></section>}
