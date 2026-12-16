# RK Life Care Inc | Visual upgrade 0.2.0

## Scope and provenance
This is an in-place evolution of the delivered 0.1.0 Next.js project, copied into a new folder for safe rollback. No live website was edited. `content/site.json` is byte-for-byte identical to V1: 19 product records, nine service/manufacturing records, three certificate references, article index, FAQs, original asset URLs and contact data. Earlier migration limitations remain documented in MIGRATION.md. No new medicines, approvals, export markets or manufacturing processes were invented.

## Implemented changes
| Area | Implementation |
|---|---|
| Design system | Large editorial typography, dark scientific hero, asymmetrical portfolio, border-led service index, responsive layouts, focus states, revised footer and interior page treatments. |
| Hero | Real R3F scene source: lathe-shaped glass concept vial with transmission, metal cap, procedural environment lights, contact shadows, particles, molecular-style connectors, damped camera response and scroll-linked rotation. Character reveals and magnetic CTAs. |
| Rendering | Dynamic scene imports, viewport-based mounting, DPR cap, mobile/reduced-motion/hardware and WebGL eligibility, fallback SVG, React error boundary. |
| Manufacturing | Pinned desktop visual and capability timeline, original facility URL and corporate film link; mobile linear story. Existing source-described third-party sequence uses a timeline. |
| Catalog | Search, category toggle, sorting, concept illustrations, hover zoom, horizontal product rail, individual details, related source listings (not clinical substitutes), prefilled enquiries. |
| Global presence | R3F globe with latitude/longitude lines, two approximate company-location markers in India and orbit controls. No invented export links or markets. |
| Navigation | Sticky translucent-to-solid header, disclosure mega menus, mobile expanding navigation, native search dialog, active links, keyboard Escape handling. |
| Motion | GSAP matchMedia, Lenis ticker integration, character/stagger/image masking, count-up, scroll progress, pinned manufacturing and magnetic hero buttons; cleanup on route change. |
| Interior pages | Shared updated page hero, about, services, product detail, certificate, blog index, location, infrastructure, contact, sitemap, search, legal and 404 styles. |
| Enquiries | Existing server-side validation and storage retained; visible submitted/error feedback; checkbox sizing fixed; no false success. |
| Assets | Graceful remote image failure, original URLs preserved; suspicious product image suppressed in display only (Cefuroxime record points to a Ceftriaxone filename). Original image requires company verification. |
| SEO | Existing metadata/robots/sitemap kept; search and incomplete blog index excluded from indexing; guard against inherited object properties in route lookup. |

## Executed checks
- `npm test`: 8/8 passing (four original content checks and four upgrade regression/source checks). These are not full UI or runtime integration tests.
- `npm run check:syntax`: 23 TS/TSX files parsed using globally installed TypeScript 5.8.3, zero syntax errors. Not a semantic type check.
- Content file comparison: byte-for-byte unchanged from V1.
- Offline preview: Chromium via Playwright, reduced-motion mode, 43 hash-route variants x 8 widths (320, 375, 430, 768, 1024, 1440, 1920, 3840) = 344 checks. No detected document horizontal overflow, missing visible headings or JavaScript page errors. The preview combines the human catalog into the products view; the real Next.js project retains separate routes. Chromium's file URL policy blocked direct file navigation in the container, so the exact HTML was loaded with Playwright set_content.
- Offline interaction checks: Cefuroxime search returned 4, veterinary filter returned 0 with source-gap notice, site search for Cefazolin returned 1, mobile menu opened. Desktop and mobile viewport screenshots visually inspected.
- `npm run typecheck`: attempted, blocked by missing installed Next.js/React/Three and related declarations; cannot claim type safety.
- `npm run build`: attempted, failed because Next.js binary is not installed.
- `npm run lint`: attempted; original project has no configured lint script. No lint pass claimed.
- Registry connectivity: DNS resolution of registry.npmjs.org failed in this environment; dependency install and actual Next.js runtime not available.

## Remaining limitations / launch gate
The downloadable HTML is an offline design and navigation preview, using SVG concept imagery rather than live WebGL/GSAP or backend API. It is not an exact rendering of the actual Next.js application. Preview browser checks do not establish that the Next.js routes, WebGL, animation cleanup, performance, accessibility, API or production build pass. True FPS and Lighthouse scores were not measured. Run dependency installation, semantic type check and build on the target machine, then perform real-browser functional, WebGL, animation, keyboard, screen-reader, accessibility, load and security checks before publishing. Advanced effects such as route exit transitions, custom cursor, morphing, full country details, export connections and multi-stage facility imagery have not been fully implemented. Only a single original facility photo URL is available, so machinery-specific storytelling and additional video footage are not fabricated. The actual logo, verified product photos, veterinary catalog, complete blog bodies, legal text and current certificates need company review and acquisition. Original Pharmexcil copy expired 31 March 2026. Original external images may stop resolving; migrate approved copies locally before replacing the old site. The header continues to use the V1 provisional RK wordmark, not the verified company logo. No mandatory paid services added.

## Local run
Extract the ZIP into a new folder; keep V1 as rollback. In PowerShell, use `npm install`, `Copy-Item .env.example .env.local`, `npm run test`, `npm run check:syntax`, `npm run typecheck`, `npm run build`, then `npm run dev` (development) or `npm start` (production, loopback bind). Follow README.md for Node.js/Windows Server 2019 and Cloudflare Tunnel deployment. Set SITE_URL to the actual deployment origin. Keep enquiry storage disabled until privacy review and secured private storage are configured.
