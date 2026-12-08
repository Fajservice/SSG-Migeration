# FAJ website migration report

## Result

The migration was implemented in the existing checkout on main. The recovery commit is **8b0a87560dee014aea29ea680d64d521fc28edef**. The production build passed with Next.js 16.5.0, React 19.2.8 and Node.js 24.21.0. The build generated 480 public pages plus Next.js internal output. Production deployment and GitHub push remain approval-controlled.

## Routing and rendering

- The audit found 879 legacy route declarations, including a wildcard and duplicate definitions. The effective public set expands to 480 pages and 473 historical redirect sources. The migration repairs 17 other broken URLs with identifiable destinations.
- The homepage, service catalog, blog archive and 80 articles, career archive and five job pages, and other public pages are statically generated. Catalog, blog and career routes load content from versioned source data.
- Historical aliases now return HTTP 308 with the query string intact. Published path casing and both slash forms are supported for the documented routes. Unknown paths, unknown blog posts and unknown job slugs return HTTP 404. This replaces the old homepage or fallback-content behavior.
- The original screen directory moved to src/screens because Windows treated src/Pages as a Pages Router directory. Components retain the existing layouts, styles, breakpoints, Cloudflare image variants and form integrations. React navigation uses Next.js Link and router APIs. Browser events, popup state and forms stay in client components.
- Initial HTML includes the blog archive, article bodies, FAQ data and Arabic FAQ and testimonial content. The app sends only the blog summaries needed for article recommendations. Link prefetch is limited on dense directories and the navigation warms routes on focus or hover. Heading styling uses CSS so hydration can finish without DOM text mutations. The closed contact drawer uses the native inert state.

## Technical SEO

- Next.js metadata supplies titles, descriptions, canonicals, robots, Open Graph, Twitter cards and the Search Console verification tag. Current service metadata comes from each service's content module. Older pages use the recovered metadata catalog. Blog articles now emit canonicals consistent with their existing Open Graph URLs.
- The parity crawl found expected differences on 12 pages. The legacy browser emitted the Image constructor as the social image on some pages. Those pages now use the configured image URL where available. Next.js also encodes spaces in URLs, normalizes viewport formatting and fills missing Open Graph text fields. The FAQ and near-me pages now emit real canonical URLs.
- All 480 pages emitted valid JSON-LD and an H1. The crawl parsed LocalBusiness on 480 pages, FAQPage on 362 and BreadcrumbList on 73. No page had fewer H1–H3 headings than the captured baseline. Page-specific structured data still comes from the existing content and schema functions.
- The checked-in sitemap and llms.txt were carried over. All 460 sitemap URLs resolved. The repository now serves a robots.txt that points at the existing sitemap.
- The original Google Ads, GA4, Clarity and Ahrefs loader was carried over. Chrome observed the Google Ads and GA4 configuration calls. The checkout uses Google's tag loader. A separately deployed GTM container would need its production configuration for verification.

## Dependencies and integrations

- Installed Next.js 16.5.0 and declared the existing ESLint globals dependency directly. React, React DOM, Bootstrap, Sharp, HTML parsing, EmailJS and Supabase remain.
- Removed React Router and React Helmet. Also removed Vite, its React and compression plugins, the Babel prop-types transform, CSSnano, the Rollup visualizer, Terser, ESLint React Refresh, gh-pages, the unused React Slick types and unused form-data, fs-extra, i, localforage, match-sorter, node-fetch and sort-by packages.
- Retired the Vite entry, preload router and build configuration, Apache SPA fallback and the backed-up Prerender.io worker source after the native build passed. Keep the live edge configuration available for rollback until rollout is approved and verified.
- Blog comments accept the new NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY settings, with compatibility for the existing VITE names. The build rejects a private Supabase key in the browser configuration. The unregistered gallery screen now checks its existing password on the server using an ignored local environment variable. The recovery commit still contains the former client-side value.

## Executed checks

| Check | Actual result |
| --- | --- |
| Dependency installation and npm ls | Passed. npm removed 203 obsolete packages from the local install. |
| Development server | Home, coffee service category and a blog article returned HTTP 200. |
| Production build and start | Passed. The local production process served the generated App Router output. |
| Public pages and aliases | 480 of 480 pages returned 200. All 490 redirects returned 308 with the test query intact. The missing page, blog and career samples returned 404. |
| Trailing slashes and Unicode | Both slash forms returned 200 for the sampled pages. The Arabic page and legacy Arabic alias passed. |
| Crawl files | sitemap.xml, robots.txt, llms.txt and favicon returned 200. All 460 sitemap entries returned 200 after following redirects. |
| Initial HTML and structured data | The crawler read page content, headings, metadata and JSON-LD directly from HTTP responses. It reported zero route, schema or Search Console verification errors. |
| Browser and forms | Chrome tested 12 desktop and mobile scenarios with zero hydration errors. The checks exercised navigation, booking, contact, WhatsApp, blog comment reads and writes, and the Google tag configuration using intercepted third-party requests. |
| ESLint | The full repository check exits with existing lint violations. The recovery checkout had 3,038 errors under the same rules. The migrated checkout reported 2,841 errors and 9 warnings, with zero findings in the App Router, route catalog or deployment configuration. |
| Type checking | Next.js completed its build-time check. The application is JavaScript. |
| Git whitespace check | git diff --check passed. |

The detailed [previous URL inventory](docs/legacy-url-inventory.json), [migrated URL and check results](docs/migrated-url-inventory.json), and [file inventory](docs/migration-file-inventory.json) are included in the checkout.

## Remaining verification

- Six internal targets have no matching page in the recovery checkout. They still return 404 and are listed with their source pages in the migrated inventory.
- The live robots directives and existing ARD manifest could not be verified from the public endpoint. The checkout had no ARD file to carry forward. Confirm and retain any live crawler configuration before cutover.
- The local browser tests intercepted external requests. Real provider delivery, production analytics collection, Core Web Vitals field data and the live Cloudflare behavior require an approved rollout check. The Ubuntu standalone bundle and live Nginx/PM2 integration remain production validation items.

## Deployment and rollback

The [Lightsail runbook](docs/LIGHTSAIL_DEPLOYMENT.md) contains the production commands, standalone packaging option, Nginx cutover, smoke checks and rollback. The previous live release and proxy configuration should be kept available for rollback.
