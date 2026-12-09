# FAJ Technical Services website

The website runs on Next.js App Router with React 19 and Node.js 24. The production build generates static HTML for the service catalog, blog, career listings and other public pages.

## Local development

Copy .env.example to .env.local and fill in the Supabase public project URL and anon or publishable key if blog comments are required. The build also accepts the existing VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY names during the transition.

~~~sh
npm ci
npm run dev
npm run lint
npm run build
npm start
~~~

The original sitemap lives in public/sitemap.xml. Run npm run generate-sitemap after editing its source URL list in generate-sitemap.js. Blog posts are read from public/data/blog.json at build time. Rebuild after publishing content or refreshing static comment counts.

For LAN development, set `NEXT_DEV_ALLOWED_ORIGINS` in `.env.development.local` to your computer's LAN hostname or IP address and restart the development server. Use comma-separated hostnames or IP addresses if you need more than one.

## Service-page performance

Service routes render their selected screen through a client dynamic import so the initial HTML does not request unrelated screens and styles. Content, metadata and the selected screen's styles are still prerendered. Keep route additions in `src/site/page-loaders.js`; run `node scripts/sync-service-paths.mjs` before development or builds to synchronize `src/site/service-paths.json` and `src/site/CatalogScreen.jsx`. Vercel runs this synchronization before `next build` and retains the staging `noindex` response header.

Archivo is self-hosted through `next/font`, removing Google Fonts requests from visitors' page loads. Its files are downloaded during the build. The header booking form and navigation icons load when needed.

## Desktop and mobile HTML

`npm run build` writes two static HTML files for each prerendered public route under `dist/device-html/`. For example, the homepage produces `desktop.html` and `mobile.html` in that directory. The contact page produces `contact-us/desktop.html` and `contact-us/mobile.html`.

Each file contains the page's initial HTML and metadata. Both use the site's responsive CSS and original asset URLs. Image preloads are targeted to desktop widths of 1,200 pixels and above or mobile and tablet widths below 1,200 pixels. To serve a copy, expose the site's public assets and `/_next/static/` at their existing URLs. Use the original page URL when serving the copy alongside the Next.js runtime.

## Server upload

Upload `dist/faj-next-release.tar.gz` to Lightsail. It contains the Next.js build, public assets, desktop and mobile HTML, project lockfile and deployment configuration. Extract it into a fresh release directory, run `npm ci --omit=dev` there using Node.js 24, then start the application using the [Lightsail runbook](docs/LIGHTSAIL_DEPLOYMENT.md).

Set the public Supabase variables before building so the release contains the correct blog comment configuration. The archive excludes local environment files and installed dependencies. The server installs its own platform-specific packages.
