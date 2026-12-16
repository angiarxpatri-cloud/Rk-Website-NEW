# Next.js bundle analysis

Status: PARTIAL

No production bundle was generated. `next build` was not run while `next dev` owned `.next`. The numbers below are development Resource Timing, which includes unminified webpack modules and is not a production budget result.

## What the source actually loads

- `app/(public)/layout.tsx` is `force-dynamic` and mounts `Motion` and `InteractionCursor` on every public page. GSAP, ScrollTrigger, and one Lenis instance stay in that shared client graph. That is the motion owner; a second copy was not added.
- `components/motion/HeroField.tsx` loads `HeroFieldScene` with `next/dynamic` and `ssr: false`. Three.js, React Three Fiber, and Drei enter through that scene and the other scene modules, not through the public layout.
- `components/Header.tsx` previously imported `Search` on every page. It now uses `dynamic(() => import('./Search'), { ssr: false })` and mounts `<Search>` only after `searchReady` is set by the search button. A headless check on `/about-us` found the dialog open with one input, and no search-named request before the click.
- Development script transfer on `/products`, `/contact-us`, and `/about-us` stayed at 8 requests. Bytes moved from 2,815,591 to 2,816,618. That is not a measured production saving.

## Left in place

The public layout stays dynamic so published CMS data is not frozen into a static shell. Server Components were not rewritten into client components.
