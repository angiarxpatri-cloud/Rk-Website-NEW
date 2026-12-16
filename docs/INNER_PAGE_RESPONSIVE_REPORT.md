# Inner-page responsive report

Measured in headless Edge with `scripts/inner-page-check.mjs` after the final CSS.

Widths: 1440 and 390. Overflow is `scrollWidth - clientWidth`.

Every sampled route returned overflow 0 at both widths:

`/about-us`, `/products`, `/manufacturing`, `/services`, `/quality-assurance`, `/quality-control`, `/certificate`, `/global-presence`, `/gallery`, `/blog`, `/contact-us`, `/search`, `/product/cefazolin-for-injection-500mg`, `/blog/leading-dry-injection-manufacturer-and-exporter`, `/this-page-does-not-exist`.

Search heading size: 112px at 1440, 54.6px at 390.

The missing page stacks the orbital mark under the copy at 390px. The outline link stayed in view. Screenshots for 768×1024 and 390×844 are in `docs/screenshots/inner-pages/after/tablet/` and `after/mobile/`.

Not measured: 2560px, a physical phone or tablet, Firefox, and WebKit. Firefox and WebKit are not installed in this environment.

Status: **PARTIAL**.
