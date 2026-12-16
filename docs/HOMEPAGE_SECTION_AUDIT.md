# Homepage section audit

Date: 2026-12-16. Before frames are in `docs/screenshots/homepage-transformation/before/`. After frames are in `after/desktop/`, `after/tablet/`, and `after/mobile/`.

| Section | Before | Change | After status |
| --- | --- | --- | --- |
| Hero | Strong type and film. The study sits in the corner of the film. | Left in place. Ultrawide width is capped. | IMPLEMENTED AND VERIFIED |
| Introduction | The story sat above a ruled statistic strip. The rings read as loose circles. | Strip removed from this section. | IMPLEMENTED AND VERIFIED |
| Vial study | A light split that resembled the introduction. | Dark field behind the same opt-in viewer. | IMPLEMENTED AND VERIFIED |
| Campaign art | Sat between the hero and the vial, repeating the opening message. | Moved to after the introduction. `ai-hero` is still on the page. | PARTIAL |
| Categories | Two different panels on a dark field. | Kept. The published product rail now follows them inside the same section. | IMPLEMENTED AND VERIFIED |
| Manufacturing | The index line crossed the labels. Chapters were already real copy. | Line sits behind the labels. Narrow screens wrap the four links. Sticky visual from 1051 px up. | IMPLEMENTED AND VERIFIED |
| Film | Existing dialog player and original file. | Not rewritten. It now follows manufacturing. | PARTIAL |
| Quality and credentials | Clear copy and an honest verification notice. | Credentials follow quality. Surfaces are paper and white. | PARTIAL |
| Services | A readable ledger. | First title enlarged. Order unchanged in the data. | IMPLEMENTED AND VERIFIED |
| Abstract science | Science study plus the molecule viewer. | Left as conceptual studies with their existing captions. | PARTIAL |
| Globe | Opt-in earth, Delhi and Jhajjar only. | Larger headline. No new countries or arcs. | IMPLEMENTED AND VERIFIED |
| Counts | Ruled cells under the introduction. | Own section. Final visible values matched the accessible text: 34, 2, 5, India. | IMPLEMENTED AND VERIFIED |
| Insights | Featured article plus two links. | Position unchanged relative to the questions. Not re-framed after the move. | PARTIAL |
| Timeline | No verified dates in the about source. | Not created. | NOT IMPLEMENTED |
| Closing enquiry | Dark panel with the published address and phone. | Larger headline. Contact data unchanged. | PARTIAL |
| Footer | Dark closing block from the earlier cinematic layer. | Not rebuilt. | PARTIAL |

The Next.js dev overlay still draws a “1 Issue” badge over the lower left of several frames. That is the hydration warning in `next dev`, not a section of the design.
