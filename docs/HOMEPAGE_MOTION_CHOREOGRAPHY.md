# Homepage motion choreography

Date: 2026-12-16.

One Lenis instance and one ScrollTrigger owner remain in `components/Motion.tsx`. This pass did not add `pin:true`.

| Moment | What moves | Where it lives | When it does not run |
| --- | --- | --- | --- |
| Hero study | Shader field, particles, camera | Existing `HeroFieldScene` | Narrow screens, reduced motion, WebGL blocked, paused, or off screen |
| Route curtain | Existing non-blocking curtain | `CinematicShell` | Reduced motion and motion mode off |
| Introduction heading | 28 px vertical ease, once | `CinematicShell` | Light mode, reduced motion, or a pointer that is not fine |
| Category panels | Alternating horizontal ease, once | `CinematicShell` | Same limit |
| Service rows | Short vertical stagger, once | `CinematicShell` | Same limit |
| Manufacturing progress | Scale of the rail, scrubbed | Existing ScrollTrigger on `.chapter-story` | Light mode and viewports under 1051 px |
| Manufacturing visual | CSS sticky, not a scroll trap | `homepage-composition.css` | Under 1051 px and reduced motion |
| Counts | Existing counter on `[data-count]` | `Motion.tsx` | The accessible number is in the page from the start |
| Film | Dialog open. No autoplay of the soundtrack. | `CorporateFilm` | Unchanged |

`immediateRender: false` is set on the three new tweens so a failed trigger cannot leave the heading, panels, or services offset.

Status: IMPLEMENTED AND VERIFIED for the source rules and the pages that rendered. The three new tweens were not frame-recorded as a timeline. That part is PARTIAL.
