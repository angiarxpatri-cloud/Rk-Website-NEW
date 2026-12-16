# Cross-browser

Status: **PARTIAL**

| Environment | Result |
| --- | --- |
| Headless Microsoft Edge | Used for every runtime check in this pass. |
| Google Chrome | Installed at `C:\Program Files\Google\Chrome\Application\chrome.exe`. Not launched. |
| Firefox | **BLOCKED**. `C:\Program Files\Mozilla Firefox\firefox.exe` is not present. |
| WebKit / Safari | **BLOCKED**. Playwright WebKit is not installed. |
| Physical Android or iOS | **BLOCKED**. Not available. Emulated widths are not devices. |

Node.js `v26.13.1`. Next.js `15.5.31`.
