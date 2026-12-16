RK LIFE CARE 2.0 - Module 18 Refined, source handover

1. Extract the complete ZIP to a new short path, e.g. C:\RKLifeCare.
2. Install Node.js 22 LTS or a compatible newer LTS.
3. Double-click START-WINDOWS.cmd, or open PowerShell in this folder and run npm install then npm run dev.
4. Open http://localhost:3000. Do not open JSX files directly.
5. For a visual reference only, open PREVIEW-OFFLINE.html in your browser. It is a static snapshot, not the actual live application.

CSS loading: root layout loads one ordered CSS entry (global, public brand, admin). All existing CSS and assets preserved. Clear browser cache with Ctrl+F5 if needed.
CMS and enquiry submission are disabled by default; configure the isolated database and other services according to .env.example before testing integrations.
Production checks: npm run typecheck; npm run lint; npm test; npm run build; npm start.

LIMITATION: npm registry DNS access was unavailable in the packaging environment. No lockfile could be generated and no live Next.js install/build/browser comparison was performed. The styling change is preventive, not a confirmed fix for the exact user-reported problem.
