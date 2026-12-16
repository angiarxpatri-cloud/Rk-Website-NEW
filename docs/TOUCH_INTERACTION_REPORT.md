# Touch interaction report

Headless Edge does not provide a physical touchscreen. These checks used clicks and the keyboard.

| Check | Result |
| --- | --- |
| Open menu at 390px | Dialog opened. `document.body` overflow was `hidden` |
| Focus on open | Close menu button |
| Escape | Dialog closed. Focus returned to Open menu |
| Horizontal overflow while the menu was open | 0 |
| Buttons under 40px at 390px | None on the sampled routes |
| Desktop submenu chevrons at 1440px | 28×32. They are the desktop disclosure controls, not the phone menu |

Gallery swipe and globe drag were not repeated in this pass. Earlier gallery code still requires a horizontal gesture before it treats a touch as a swipe. The custom cursor stays off for coarse pointers.

Status: **PARTIAL**.
