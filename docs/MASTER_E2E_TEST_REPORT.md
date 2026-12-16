# Master end-to-end test report

Date: 2026-12-16. Production process: `npm run start -- -p 3010` after a successful `npm run build`.

## Automated suite

Command: `npm test` (`node --test tests/*.test.mjs`).

Result: 291 passed, 0 failed, 0 skipped, 0 todo. Duration about 778 ms.

Included new or updated coverage:

- `/gallery` is published
- search index includes `/gallery` and still excludes careers, secret drafts, and privacy
- media catalog rejects a `javascript:` facility row and keeps an authorized `/api/media/` row
- scheduled-publish decision, newsletter consent and HMAC token
- design-token CSS markers
- generated-family count 5 and AI file count 18
- Windows storage path uses `path.resolve`

These are source and policy tests. They are not a substitute for a live database.

## Production HTTP smoke

| URL | Result |
| --- | --- |
| `/` | 200 |
| `/gallery` | 200 |
| `/about-us` | 200 |
| `/products` | 200 |
| `/contact-us` | 200 |
| `/blog` | 200 |
| `/global-presence` | 200 |
| `/quality-assurance` | 200 |
| `/manufacturing` | 200 |
| `/services` | 200 |
| `/admin/login` | 200 |
| `/sitemap.xml` | 200, empty urlset while indexing is off |
| `/robots.txt` | 200, `Disallow: /` while indexing is off |
| `/api/ready` | 503 `{"status":"unavailable"}` |
| `/api/newsletter` POST | 503, message that no address was saved |
| `/admin` and `/admin/dashboard` logged out | 307 to `/admin/login` |

## Browser interactions (Chromium automation)

| Flow | Result |
| --- | --- |
| `/gallery` load | Heading, search, four filters, “2 matching items”, film and concept cards |
| Play film | Dialog opened. Video src `/videos/facility-story.mp4`. After load: readyState 4, 1920×1080, 28.266 s, error null |
| Film filter | “1 matching item”. Concept card removed from the tree |
| All filter | “2 matching items” restored |
| Search label after CSS rebuild | 8px between the words “Search media” and the input |
| `/blog` | 9 articles, topic/year/sort, newsletter form, Subscribe disabled |
| Desktop About submenu at 1366 | Expanded. Our story, Infrastructure, Our locations, Global presence |
| Mobile menu at 390 | Expanded. Close, search, and mobile submenu buttons |
| `/contact-us` | Enquiry fields present. 49 form controls at 320px |
| `/admin/login` | CMS-disabled message. Sign-in disabled |
| Homepage at 390 | Chapters and product links rendered. Canvas count 0 |

## Not executed

- Logged-in admin create, edit, archive
- Document upload and download
- SMTP send and inbox receipt
- WhatsApp provider delivery
- Scheduled job against a real `publishAt` row
- Newsletter row stored and unsubscribe token consumed
- WebGL canvas frame
- Firefox, WebKit, Safari, or a physical phone

Status: PARTIAL. Database, mail, and WhatsApp end-to-end flows are BLOCKED.
