# FAJ website migration plan

Recovery point `8b0a87560dee014aea29ea680d64d521fc28edef` on `main`. The working tree was clean at the start of the audit.

## Baseline

- The Vite entry mounts React Router, the popup context and React Helmet. Route declarations include repeated paths, historical `.php` aliases, two parameterized routes and a wildcard redirect to the homepage. Preserve the effective first match for repeated paths and record each declaration in the route inventory.
- The public sitemap is generated from a separate URL list. Blog URLs also come from `public/data/blog.json`, and career detail URLs come from `src/data/careerJobsData.js`. Compare all three sources to the production build.
- Service components mix static content, local JSON fetched in effects and browser interactions. Some brand and area pages already source their full content from local JavaScript modules. Browser-dependent code includes media queries, viewport-dependent image variants, document observers, scroll management, storage, and form submission.
- The old HTML contains Search Console verification, LocalBusiness and review structured data, image preload hints, Google Ads, GA4, Clarity and Ahrefs. Route-level metadata and JSON-LD come from Helmet and shared page components.
- Integrations include Cloudflare Images, WhatsApp, EmailJS, FormSubmit and Supabase comments. The local Vite environment file contains two Supabase settings. Only the public URL and anon/publishable key belong in the browser bundle.
- The checkout contains an Apache SPA fallback and a Cloudflare prerender worker backup. It contains no tracked Nginx or PM2 configuration, robots file or ARD manifest. Verify public crawler files against the production site if reachable.

## Implementation order

1. Inventory source URLs and record existing metadata and structured data before replacing routing or SEO.
2. Install Next.js App Router in this checkout. Keep the existing JavaScript, CSS, assets and public data. Use server routes and static parameters for the existing catalog, blog and career pages, HTTP redirects for aliases and a real HTTP 404 for missing pages.
3. Replace Router links and hooks with Next navigation. Keep browser interaction inside client boundaries and render meaningful service and article content in the initial HTML.
4. Migrate metadata to Next metadata exports and preserve JSON-LD, Search Console verification, crawl files and analytics. Check all URLs from the legacy router and sitemap.
5. Build and serve locally, exercise browser navigation and forms with external writes intercepted, then document check results and the Lightsail deployment and rollback. Production deployment, Cloudflare changes and GitHub pushes require separate approval.
