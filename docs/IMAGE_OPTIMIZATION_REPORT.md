# Image optimization report

`scripts/register-generated-visuals.mjs` uses `sharp` to write WebP at quality 76. Sizes follow the sizes the image component already requests: master, 960, and 480. Extra widths at 768, 1024, 1440, and 1920 were not written, because the `srcset` does not ask for them.

EXIF was not copied. Sharp’s default WebP encode does not attach the source JPEG metadata.

Measured master sizes:

| File | Dimensions | Bytes |
| --- | --- | --- |
| `quality-analytical-precision.webp` | 1672×941 | 26,072 |
| `quality-assurance-field.webp` | 1672×941 | 62,148 |
| `quality-control-bench.webp` | 1672×941 | 26,036 |
| `contact-scientific-field.webp` | 1672×941 | 22,956 |

In headless Edge, the homepage quality image, the assurance image, the control image, and the contact image each resolved to the 960 variant at a 1440px viewport and the 480 variant at 390px.

No page-transfer or Lighthouse score was measured. A production `next build` was not run while the dev server was using the same `.next` directory.

Status: **PARTIAL**.
