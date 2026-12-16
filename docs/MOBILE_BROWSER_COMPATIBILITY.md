# Mobile browser compatibility

| Environment | Result |
| --- | --- |
| Microsoft Edge, headless, emulated viewports | Used for every measurement in this pass |
| Chrome | Not launched separately. Edge is the Chromium build on this machine |
| Firefox | **BLOCKED**. Not installed |
| WebKit / Safari / iOS | **BLOCKED**. Not installed and no physical device |
| Android device | **NOT IMPLEMENTED** |

`viewport-fit: cover` is already set, and the menu padding uses `env(safe-area-inset-*)`. Those insets are 0 in this desktop emulation, so the safe-area padding was not visually confirmed on a notched phone.

Status: **PARTIAL**.
