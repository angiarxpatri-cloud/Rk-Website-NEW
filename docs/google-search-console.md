# Google Search Console setup (not connected)
1. Sign in as authorized business owner at https://search.google.com/search-console/ .
2. Add/select domain property rklifecare.com; copy the supplied DNS TXT value and have authorized DNS owner add it, then verify. Alternatively URL-prefix property with HTML meta token: set GOOGLE_SITE_VERIFICATION to provided token (not full tag), use production indexing configuration and verify. For HTML verification file, put the exact provided file in public/ and deploy. No token or DNS record was created here.
3. After approval, submit https://rklifecare.com/sitemap.xml and verify HTTP 200 and canonical host.
4. Inspect home, both categories, major manufacturing/services, samples of product pages and full blog articles. Request indexing for important updated URLs where appropriate.
5. Monitor Page indexing, sitemap errors, crawl stats, Core Web Vitals, manual actions, security issues and search performance by query/page/country/device. Save pre-launch baseline export and compare weekly after migration. Review exclusions intentionally caused by noindex and missing content.
6. Do not assume submission guarantees indexing or rankings. No Search Console metrics available in this project.
