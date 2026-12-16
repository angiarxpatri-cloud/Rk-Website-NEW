# Final blocker closure report

Date: 2026-12-16.

## Closed

| Blocker | Evidence | Status |
| --- | --- | --- |
| Film control name mismatch | Lighthouse audit score 1 after rebuild | FIXED AND VERIFIED |
| Globe help contrast 1.06 | Lighthouse color-contrast score 1. Accessibility 100 | FIXED AND VERIFIED |
| Mobile Lighthouse performance under 90 | Final score 92, TBT 210 ms, CLS 0 | VERIFIED |
| Production build | `npm run build` exit 0 after the contrast change | VERIFIED |
| Broken internal pages | 79 same-origin paths crawled from `/`, including products, articles, services, gallery, contact, and certificate. No 4xx or 5xx | VERIFIED |

## Tried and reverted

Deferring `gsap`, `ScrollTrigger`, and `lenis` out of the initial module graph was implemented and measured. Mobile total blocking time rose to 4,240 ms and Performance fell to 61. The file was restored from commit `fe6dcf6`. The following Lighthouse run is the one cited above.

## Still open

| Blocker | Exact state | What was tried | Required dependency | Status |
| --- | --- | --- | --- | --- |
| MongoDB | `/api/ready` HTTP 503 `{"status":"unavailable"}`. No `.env.local` | No client connection and no writes | Isolated `MONGODB_URI`, database name, `CMS_ENABLED=true` for that instance only | BLOCKED |
| SMTP | `SMTP_ENABLED` false, empty credentials | No send | Host, user, password, from address, test recipient | BLOCKED |
| WhatsApp | No provider call exists | No send | Provider, token, phone number id, consent | BLOCKED |
| Scheduled publish and newsletter storage | Unit tests pass. Live POST returns 503 and stores nothing | Fail-closed path confirmed earlier | Same MongoDB and `NEWSLETTER_UNSUBSCRIBE_SECRET` | BLOCKED |
| Admin workflows | Login copy says CMS is disabled. Sign-in stays disabled | Logged-out redirect already confirmed | Isolated database and an administrator account | BLOCKED |
| SEO target 95 | Score 58. `is-crawlable` is 0 | Indexing was not turned on. Deployment tests reject indexing outside an explicit production launch | A decision to index the real HTTPS host | FAILED |
| LCP 2.5 s | 2.8 s | Performance category still reached 92 | Further hero tuning | FAILED |
| Shared studio-glass artwork | Audit family count 1 | Not replaced in this pass. Hero tests require the `studio-glass` visual | Unique generated files for the two homepage placements | PARTIAL |
| npm audit high and critical | 1 critical, 3 high, 10 moderate | `npm audit fix --force` was not run | Reviewed upgrades | PARTIAL |
| Firefox, WebKit, physical devices | Firefox is not installed. No WebKit browser was available | Chromium emulation and headless Chrome only | Those browsers or devices | NOT STARTED |
| Modules 19–25 | No requirements in the repo | No code | Specifications | NOT STARTED |

INP was not measured. The event-timing buffer stayed empty in the earlier automated session, and this pass did not invent a value.
