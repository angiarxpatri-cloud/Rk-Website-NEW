# Individual page design audit

Browser: headless Microsoft Edge. Dev server: `http://127.0.0.1:3040`. Before frames are desktop 1440×900. After frames are desktop 1440×900, tablet 768×1024, and mobile 390×844. Horizontal overflow was 0 on every route below at 1440 and 390.

| Route | Previous issue | Change | Status |
| --- | --- | --- | --- |
| `/about-us` | Already an editorial split with the company statement and Delhi / Jhajjar panel. | Entrance moves the heading on the x axis. No new history or leadership. | PARTIAL |
| `/products` | Dark catalog hero and published count already present. | Catalog heading enters on the y axis. Filters and search are the existing catalog. | PARTIAL |
| `/product/cefazolin-for-injection-500mg` | Generic product hero shared by listings. | Silver field and a narrower heading. Gallery, specs, and enquiry links stay on published fields. | PARTIAL |
| `/manufacturing` | Dark industrial hero already distinct. | Heading enters from below. Existing capability chapters and opt-in study remain. | PARTIAL |
| `/services` | Business ledger already distinct from manufacturing. | Heading enters on the x axis. No new service claims. | PARTIAL |
| `/quality-assurance` | Dark scientific hero. A light-background experiment washed out the type and was removed. | Dark hero kept. | PARTIAL |
| `/quality-control` | Light green, close to the document page. | Field set to `#e4efe6`. | PARTIAL |
| `/certificate` | White document hero, close to other light pages. | Warm paper field `#f6f1e8`. Document access is unchanged. | PARTIAL |
| `/global-presence` | Existing directory and opt-in globe. | Heading entrance only. No new countries or routes. | PARTIAL |
| `/gallery` | Existing media center. | No new media. | PARTIAL |
| `/blog` | Existing editorial index. | No new articles. | PARTIAL |
| `/blog/leading-dry-injection-manufacturer-and-exporter` | Reading position was not shown. | Reading bar added. Scale 0.1369 at the top after 1.5s. | PARTIAL |
| `/contact-us` | Existing enquiry layout. | Heading entrance only. Success still requires a server reference. | PARTIAL |
| `/search` | Heading matched other light heroes. | Heading computed at 112px / 54.6px. Existing 74 results and category filters still rendered. | PARTIAL |
| `/this-page-does-not-exist` | Small recovery panel and a generic globe image. | Dark recovery composition with the orbital mark. | PARTIAL |

The dev overlay reported “1 Issue” on most of these pages and “2 Issues” on search. Pages still rendered. That hydration warning is unchanged.

Screenshots: `docs/screenshots/inner-pages/before/` and `docs/screenshots/inner-pages/after/desktop|tablet|mobile/`.
