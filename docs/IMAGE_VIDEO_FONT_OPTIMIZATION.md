# Images, video, and fonts

Status: PARTIAL

## Measured on the development server

Both samples requested 0 `.mp4` files on `/`, `/products`, `/contact-us`, and `/about-us` during the first 1.2 seconds after DOMContentLoaded. Homepage image transfer was 38,932 bytes. Contact image transfer was 11,854 bytes. Products and about transferred 0 image bytes in that window.

`FacilityHero` and `AboutFilm` keep `preload="none"`. The original corporate video files were not overwritten or deleted. The hero poster uses `fetchPriority="high"` and a 768w / 1672w `srcSet`. Other posters stay lazy.

## Not changed

`next/font` was not introduced. The stack remains Inter, Segoe UI, Arial. No font files were added. AVIF conversion was not run. No image was preloaded beyond the existing hero poster.
