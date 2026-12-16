# Initial V5 source SEO audit — 14 December 2026
Reviewed V5 public layouts, catch-all route, CMS projection, source catalog, robots, sitemap, nav, enquiry form, image handling, SEO editor and redirect config. This is a source review, not a deployed crawl.

| Finding | V5 observation | V6 action |
|---|---|---|
| Homepage canonical | No explicit canonical | Self-referencing absolute canonical |
| Product metadata | 34 products shared the same generic description | 34 unique name-specific descriptions |
| Service/manufacturing overrides | SEO fields discarded when converting to arrays | Published SEO map retains overrides |
| Categories | Two fixed category routes; new categories via query string | Dedicated category URLs, published catalog links |
| Schema | No JSON-LD component in source | Organization, WebSite, WebPage, BreadcrumbList, Product, Service and complete BlogPosting |
| Sitemap | Separate exclusions; no staging indexing switch | Shared eligibility policy; explicit production opt-in |
| Redirects | One compatibility redirect | Retained, plus verified /contact alias |
| Analytics | No GA4 integration | Opt-in gated, conversion only after new stored enquiry |
| Enquiry CTA | Catalog card passed product name only; quote CTA did not preselect quote | Product slug and quote preselection |
| Editorial | 9 summary-only blogs; full original texts unavailable | Keep summaries noindex until full approved body available |
| Admin SEO | Global title/description only and partial per-module fields | Published audit, expanded fields and preview |
| Performance | Existing lazy 3D and reduced-motion fallback | Retained; image error state corrected; no measured improvement claimed |

Production HTTP status, broken links, external media, visual mobile/accessibility, indexed URL export and field performance remain unmeasured. No live DNS or content was changed.
