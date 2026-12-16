# Homepage before and after

Date: 2026-12-16. Edge headless. The before set was captured before commit `12a466a` was followed by the composition edits. The after set was captured from the edited page.

| Frame | Before | After |
| --- | --- | --- |
| Desktop hero | `before/desktop/hero.png` | `after/desktop/hero.png` and `after/widths/hero-1366.png`, `hero-1920.png` |
| Desktop introduction | Count strip under the story | `after/desktop/introduction.png` shows the story alone |
| Desktop categories | `before/desktop/portfolio.png` | `after/desktop/view-portfolio.png` |
| Desktop manufacturing | Index line across the labels | `after/desktop/view-capabilities.png` shows the concept still beside the chapters |
| Desktop services | Not isolated on desktop before | `after/desktop/business-services.png` |
| Desktop counts | Inside the introduction | `after/desktop/view-published-record.png` shows 34, 2, 5, India |
| Desktop globe | `before/desktop/global.png` | `after/desktop/view-global.png` |
| Desktop vial | Light section | `after/desktop/view-scientific-visualization.png` is a dark band |
| Mobile hero | `before/mobile/hero.png` | `after/mobile/hero.png` |
| Mobile manufacturing | Overlapping stitch | `after/mobile/view-capabilities.png` stacks the chapters |
| Mobile counts | Not a separate band | `after/mobile/published-record.png` |
| Full pages | `before/*/home-full.png` | `after/*/home-full.png` |

Widths checked for horizontal overflow, all 0: 320, 375, 390, 430, 768, 1024, 1366, 1440, 1920. A 2560 frame was not captured.

Some early element screenshots of very tall sections came back blank or showed the wrong band, because smooth scrolling had not settled. The `view-*.png` files taken after `scrollIntoViewIfNeeded` and a pause are the ones used for the scores. `after/desktop/portfolio.png` is a blank element capture and is not evidence.
