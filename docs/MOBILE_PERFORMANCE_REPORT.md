# Mobile performance

Observed preview: mobile background video has no source before explicit Play; native playback and pause tested. This avoids initial background-video request in source policy. Existing file sizes (bytes), not measured network transfers:

| File | Bytes |
|---|---:|
| `public/images/ai-generated/posters/homepage-video-cover-768.webp` | 34,312 |
| `public/images/ai-generated/posters/homepage-video-cover.webp` | 94,322 |
| `public/images/ai-generated/posters/corporate-film-poster-480.webp` | 25,938 |
| `public/images/ai-generated/posters/corporate-film-poster.webp` | 159,978 |
| `public/videos/facility-mobile.mp4` | 922,618 |
| `public/videos/facility-hero.mp4` | 5,345,413 |
| `public/videos/facility-story.mp4` | 9,743,150 |

No live build, bundle analysis, Lighthouse, LCP/INP/CLS, battery, CPU/GPU, throttled network or real-user data available. No performance score claimed.
