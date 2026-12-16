# Page-specific animation manifest

Motion still has one owner. `components/Motion.tsx` creates the only Lenis instance, and `app/(public)/template.tsx` still owns the route stage. This pass adds entrances inside the existing desktop, non-light branch of `components/motion/CinematicShell.tsx`. Each call uses `immediateRender: false` and runs once. A page only animates a heading that exists on that page.

| Page type | Selector | Motion |
| --- | --- | --- |
| About | `.about-hero h1` | x −28 |
| Catalog | `.catalog-hero h1` | y 22 |
| Product listing | `.pagehero-product h1` | y 16 |
| Manufacturing and capabilities | `.industrial-hero h1` | y 30 |
| Services | `.b2b-hero h1` | x 22 |
| Quality Assurance | `.quality-assurance .quality-hero h1` | y 14 |
| Quality Control | `.quality-control .quality-hero h1` | x −18 |
| Certifications | `.quality-documents .quality-hero h1` | y 10 |
| Article | `.editorial-reading h1` | y 18 |
| Contact | `.contact-editorial-hero h1` | y 20 |
| Global presence | `.global-hero h1` | y 24 |
| Search | `.pagehero-search h1` | x −16 |

Article reading uses a separate scrub on `.editorial-public`, from scaleX 0 to 1. It is hidden for reduced motion and for motion modes `off` and `light`.

These entrances were not frame-compared in this pass. The reading bar was measured: on the sampled article, at the top of a 1440px viewport, scaleX was 0.1369 after 1.5 seconds.

Status: **PARTIAL**.
