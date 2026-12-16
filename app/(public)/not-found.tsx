import Link from 'next/link';
import ScientificMark from '../../components/motion/ScientificMark';
import PageReady from '../../components/PageReady';
export default function NotFound(){return <><section className="missing-page section"><div className="wrap missing-grid"><div><div className="eyebrow">404 / Page not found</div><h1>Let’s get you back on track.</h1><p>Explore the product portfolio or return to the RK Life Care homepage.</p><div className="actions"><Link className="button light" href="/">Return home ↗</Link><Link className="button outline" href="/products">Explore products</Link></div></div><ScientificMark className="missing-mark"/></div></section><PageReady/></>}
