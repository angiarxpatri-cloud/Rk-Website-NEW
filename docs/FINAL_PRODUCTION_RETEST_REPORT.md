# Production retest

Date: 2026-12-16. Status: **PARTIAL**. Launch: **not accepted**.

## Build

A dev server on port 3010 had replaced `.next` after the first successful build. That server was stopped. `npm run build` was run again and exited 0. Build id: `fIAhtrqYPxoMDvxFMJScT`. The build prints unused-symbol and `<img>` warnings and does not fail on them.

`node --test tests/*.test.mjs`: 310 passed, 0 failed.

Production process: `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3050` (PID 10996). Log: `docs/evidence/targeted-blocker-closure/production-server.log`. Ready in 286 ms. No development badge was found in the production DOM (`devBadge: false`).

## HTTP

From `production-smoke.json`, using `fetch` against `127.0.0.1:3050`:

| Request | Status |
| --- | --- |
| `/`, `/our-locations`, `/gallery`, `/product/cefazolin-for-injection-500mg`, `/manufacturing`, `/infrastructure` | 200 |
| `/this-page-does-not-exist`, `/product/not-a-real-product`, `/blog/not-a-real-article` | 404 |
| `/robots.txt`, `/sitemap.xml` | 200 |
| `/api/health` | 200 |
| `/api/ready` | 503 |
| `POST /api/enquiry` | 503 |

Response header on the HTML routes: `x-robots-tag: noindex, nofollow`. `/robots.txt` disallows `/` while indexing is off. The homepage `<title>` is “Dry Injection Manufacturer & Exporter in India | RK Life Care Inc”. A meta description, canonical `https://rklifecare.com`, and Open Graph tags are in the full HTML. The description element is streamed after `</head>` (offset 65864, head ends at 1998), which is why Lighthouse does not always count it.

Locations heading color `rgb(244, 250, 242)`, hero background `rgb(7, 20, 15)`, overflow 0. Gallery shows `MEDIA CENTER` and does not show `MODULE 14`. Infrastructure heading stays `rgb(16, 45, 35)`.

## Lighthouse

Three mobile runs, Chrome headless at `C:\Program Files\Google\Chrome\Application\chrome.exe`, form factor mobile, throttling method `simulate`, route `http://127.0.0.1:3050/`. JSON: `lighthouse-mobile-1.json`, `lighthouse-mobile-2.json`, `lighthouse-mobile-3.json`. Same machine as the server. These are lab results, not field INP. Lighthouse `interactive` is TTI.

| Run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | TTI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 89 | 96 | 96 | 58 | 1.8 s | 0 | 436 ms | 3.7 s |
| 2 | 95 | 96 | 96 | 58 | 1.8 s | 0 | 254 ms | 3.1 s |
| 3 | 87 | 96 | 96 | 69 | 2.8 s | 0 | 217 ms | 3.7 s |
| Median | 89 | 96 | 96 | 58 | 1.8 s | 0 | 254 ms | 3.7 s |
| Worst | 87 | 96 | 96 | 58 | 2.8 s | 0 | 436 ms | 3.7 s |

Accessibility and Best Practices meet 95. Median LCP is under 2.5 s. Median Performance 89 misses 90. The worst LCP, 2.8 s, misses 2.5 s.

The LCP element on every run is the facility hero image, `div.facility-media > img` inside `.flagship-stage`. The discovery audit says `fetchpriority=high` is applied, the request is in the initial document, and the image is not lazy. Run 3’s extra time is element render delay, not a long image download (resource load duration about 6 ms). Run 1 had a higher time to first byte (137 ms) than runs 2 and 3 (about 10–13 ms).

SEO failures: `is-crawlable` on all three runs, because robots disallow indexing. `meta-description` failed on runs 1 and 2 and passed on run 3. The tag exists in the response; it is not inside the first `</head>`. Indexing was not enabled to change the score.

## Browsers and devices

| Environment | Result |
| --- | --- |
| Headless Edge | Production smoke, 3D scenes, earlier responsive matrix |
| Headless Chrome | The three Lighthouse runs |
| Firefox | Not installed |
| Playwright WebKit | Not installed |
| Physical phone or tablet | Not attached |

Manual check for the owner, on a real phone and a real tablet, in Safari and Firefox if those browsers are available:

1. Open `/our-locations`. Confirm the heading is light on the dark green field and the Delhi and Jhajjar plates can be read.
2. Open `/gallery`. Confirm the label is Media center, both items fit, and the film dialog opens, closes with Escape or the close control, and can be swiped if the device uses touch.
3. Open a product with no photograph. Confirm the page says the photograph is unavailable.
4. Tap Explore 3D on the homepage vial and on the globe. Confirm a canvas appears and Close 3D removes it.
5. Submit a contact form only after MongoDB and SMTP are configured. Confirm the admin lead exists, and confirm separately whether a message arrived at `SMTP_TEST_RECIPIENT`.

## Responsive

`docs/evidence/targeted-blocker-closure/responsive.json` is the dev-server matrix before the gallery film-mark width fix. It recorded overflow only on `/gallery` at 320, 360, 375, 412, and 430. `responsive-gallery-recheck.json` reran those five widths after the CSS fix and recorded `failures: []`. Production smoke at 1440 recorded overflow 0 on locations, gallery, infrastructure, and home. The full width list was not repeated on the production server. All of these widths are browser emulation.
