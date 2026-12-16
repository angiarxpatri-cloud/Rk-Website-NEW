# Page design scorecard

Date: 2026-12-16. Status: **PARTIAL**.

Scores are a first-screen reading of `docs/screenshots/final/after/`, taken in headless Edge against `next dev`. They are not a Lighthouse score and not an award. The scale is 1–10 for hierarchy, brand fit, and whether the first screen is actually readable. A page can return HTTP 200 and still score low.

The round “N” is the Next.js development mark. It is counted only where it covers content. It is absent from a production build.

| Page | First screen | Score | Limit |
| --- | --- | --- | --- |
| Homepage hero | Dark field, large serif headline, two actions, facility film with an explicit “not a product” label. | 8 | In `next dev`, the N mark covers “Watch original film”. |
| Homepage introduction | Editorial split. The “01 / Our story” seal sits clear of the caption. The vials are labeled concept art. | 8 | Still a supplied illustration, not a new photograph. |
| About | Light identity split. Delhi and Jhajjar sit in a dark panel. Current nav state is clear. | 8 | No photograph, by the story test. |
| Products | Dark catalog hero, published count 34, human and veterinary links. | 8 | The product grid is below this frame and was not re-scored. |
| Product, Cefazolin 500 mg | Light editorial header, strength as type, honest “verified photograph unavailable”. | 7 | The left panel is empty of a pack shot. |
| Manufacturing | Dark hero, distinct from products. The side panel is the word “Precision” over a bar row. | 7.5 | No facility photograph in the hero. |
| Infrastructure | Light hero, “Jhajjar.” panel, readable dark type. | 7.5 | Same industrial card language as manufacturing. |
| Services | Dark hero plus a bordered statement. No shared film. | 8 | No service artwork. The test forbids one. |
| Quality assurance | Dark split. “Quality without compromise” is type, not a certificate. | 7.5 | The right column repeats the quality-evidence pattern used on QC and certificates. |
| Quality control | Mint field, distinct from QA. A blurred glass image starts at the bottom edge. | 7 | That image is cropped and unlabeled in this frame. |
| Certificate | Warm paper, disclaimer that dates are not regulatory approval. | 7.5 | No certificate graphic. |
| Global presence | Dark hero and an India mark naming Delhi and Jhajjar only. | 7.5 | The interactive globe is below the fold and was not opened here. |
| Pharma exports | Same India panel and action pair as global presence, with its own headline. | 7 | The hero is a close variant of global presence, not a separate art direction. |
| Gallery | Dark media hero, filters, “2 matching items”. | 6.5 | A large empty band sits before the film. The eyebrow says “MODULE 14”, which is an internal label. |
| Blog | Dark journal hero, count 09, topic chips. | 8 | Covers were not generated. |
| Article | Dark title, byline, reading bar, then the summary. | 7.5 | No cover image. The body is only starting in the frame. |
| Contact | Dark invitation, email, phone, and the two cities. A network drawing starts underneath. | 7.5 | The form itself is below this frame and was not submitted. |
| Search | Large “Search”, a real field, 74 results with 10 shown. | 7.5 | The first screen is mostly chrome. Result rows are only starting. |
| Our locations | Address cards for Rohini and Jhajjar are readable. The hero is not. | 4 | Heading, crumb, and eyebrow are `#e5f1df` on `#eef4ec`. This is the only sampled page whose title fails on sight. |
| Not found | Dark recovery, orbital mark, two ways back. | 8.5 | The screen is right. On `next dev` the HTTP status is still 200. |
| Admin login | Split green panel and a disabled sign-in. The CMS-disabled note is visible. | 8 | The signed-in dashboard was not opened. |
| Mobile home, 390 | Headline and actions stack. The film is in view and labeled as a generated cover. | 8 | Emulated width, not a phone. |
| Mobile products, 390 | Count 34 stacks under the actions. | 7.5 | The N mark covers the start of “Veterinary dry injections”. |
| Tablet home, products, contact, manufacturing | Overflow 0 at 768. | Not separately scored | These frames confirm fit. They were not given a second creative score. |

No other public route was given a number. Category, service-detail, manufacturing-detail, news, and the rest of the catalog were not opened in this screenshot set. The earlier production crawl found 79 paths with no HTTP error. That crawl did not score their design.

Homepage sections beyond the hero and the introduction were captured (`home-portfolio`, `home-capabilities`, `home-quality`, `home-global`, `home-partnership`, `home-scientific-visualization`) and are not given separate scores here. The page score above is the hero plus the introduction, which were the frames reviewed for this card.
