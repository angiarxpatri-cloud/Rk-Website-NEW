import Image from 'next/image';
/** Original logo supplied by the company, preserved without recolouring. */
export default function BrandLogo({priority=false}:{priority?:boolean}){return <Image className="rk-company-logo" src="/brand/rk-life-care-logo.webp" alt="RK Life Care Inc" width={581} height={100} priority={priority} unoptimized/>}
