# Local QA and preview

1. Run `npm run preview` to serve bundled content on http://127.0.0.1:3017. This local process disables CMS, enquiry delivery and SMTP. It overrides site and admin origins for this session. Use `npm run dev` for normal configured development.
2. In a second terminal run `node scripts/qa-preview.mjs` for menu, search, Escape and focus restoration, reduced motion, hero controls, sitemap status and a blog share URL.
3. Run `node scripts/qa-preview.mjs --routes` for the additional route scan. This requires Playwright Chromium or Microsoft Edge. It checks the static inventory plus admin login, internal link destinations, browser errors, page width and text overflow at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Resizing one browser window cannot simulate every mobile device.
4. Run `npm test`, `npm run typecheck` and `npm run lint`. Stop the development server before running `npm run build` because both use .next.
5. Run the MongoDB integration test only against a dedicated test instance following mongodb-configuration.md. The test covers enquiry persistence, duplicate prevention and concurrent job claims.

## Audit scope

The homepage now keeps the initial panel visible until the visitor switches panels. The logo has a light background on the dark hero. The development indicator no longer covers navigation. Reduced motion selects a static illustration. The browser-extension class warning is suppressed on the body element, which can also mask other body attribute discrepancies.

The production build with bundled content and 312 unit tests passed. The isolated database test passed. Standalone ESLint reported no errors and 16 warnings. Eight concern native image elements, including original documents and responsive posters. The other eight concern destructuring that deliberately omits fields. Keep those exclusions when refactoring.

Authenticated admin workflows, live CMS content, actual message delivery, deployment configuration and physical iOS/Android devices still need verification before release. No live enquiries or emails were sent.
