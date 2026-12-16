# Visual regression

Date: 2026-12-16. Status: **PARTIAL**. Screenshots exist. A pixel-diff baseline was not computed.

## Method

1. Headless Chrome `--screenshot` at 1440×900, 768×1024, and 390×844 for the first after set. These files are the viewport, not the full document.
2. Playwright driving the same system Chrome, `fullPage: true`, after `domcontentloaded` plus a short wait. `networkidle` never settled and was not used.
3. Overflow: `scrollWidth - clientWidth` on the document element.

Server: `http://127.0.0.1:3010` after the footer contrast rebuild.

## Overflow

Extra horizontal pixels were 0 at 320, 390, 768, and 1440 on `/`, `/products`, `/about-us`, `/contact-us`, and `/gallery`.

## Screenshots

Before, pre-cinematic production, viewport only:

- `docs/screenshots/visual-transformation/before/desktop/home.png`

Tablet and mobile before shots were not saved. The current server already serves `cinematic.css`, so those before frames cannot be recaptured from this process.

After, viewport:

- `after/desktop/home.png`, `products.png`, `contact.png`, `about.png`
- `after/tablet/home.png`
- `after/mobile/home.png`

After, full page:

- `after/desktop/home-full.png`, `products-full.png`, `about-full.png`, `contact-full.png`, `gallery.png`, `manufacturing.png`, `global.png`, `blog.png`, `admin-login.png`, `webgl.png`, `globe.png`
- `after/tablet/home-full.png`, `products.png`
- `after/mobile/home-full.png`, `products.png`, `contact.png`, `home-320.png`

## Defect found and corrected

Footer copyright used `#53685d` on the new night background. Lighthouse reported contrast 3.14. `cinematic.css` now sets `.footer .footline` and its span to `#e7f3ea`. The following mobile Lighthouse run reported color-contrast score 1 and zero contrast items.

## Routes not captured as full-page images

Search, news, individual product details, certificate, careers (no public careers route in the published registry), and the authenticated admin dashboard. Logged-out admin login was captured. Authenticated admin screens were not opened because CMS and MongoDB are not configured.
