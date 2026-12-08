# Lightsail deployment and rollback

These steps target the existing Ubuntu instance with Nginx in front of a Next.js process managed by PM2. Keep each release in its own directory on the server.

## Prepare a release

1. Snapshot the current Nginx site configuration and its document root or upstream. Record the current release path and PM2 process name. Keep the deployed Vite files available for rollback.
2. Run `npm ci` and `npm run build` from the approved source revision using Node.js 24. Set the Supabase URL and anon or publishable key in the build environment so Next.js can embed those two public values.
3. Upload `dist/faj-next-release.tar.gz` to Lightsail. Set `FAJ_RELEASE_ARCHIVE` to the uploaded archive and `FAJ_RELEASE_DIR` to a new directory for this release. The source migration recovery point is 8b0a87560dee014aea29ea680d64d521fc28edef.
4. Compare the current public robots.txt and any /.well-known/ard.json or /.well-known/ai-catalog.json to the release. Preserve the verified live artifacts or existing edge rules where those files are managed outside Git. The checked-in robots.txt points to the existing sitemap.
5. Extract the archive, install the production dependencies on Ubuntu, and stage the process on a vacant local port.

~~~sh
mkdir -p "$FAJ_RELEASE_DIR"
tar -xzf "$FAJ_RELEASE_ARCHIVE" -C "$FAJ_RELEASE_DIR"
cd "$FAJ_RELEASE_DIR"
node --version
npm ci --omit=dev
FAJ_RELEASE_DIR="$PWD" FAJ_PORT=3000 pm2 start deploy/ecosystem.config.cjs
pm2 logs faj-next --lines 30 --nostream
curl -fsS http://127.0.0.1:3000/
curl -fsS http://127.0.0.1:3000/sitemap.xml
curl -fsS http://127.0.0.1:3000/robots.txt
~~~

Use the stage port in deploy/nginx-next.conf if it differs from 3000. Preserve the existing TLS, www redirect and crawler-file directives. Replace the old SPA fallback with the supplied proxy location, then validate the complete configuration before reloading Nginx.

~~~sh
sudo nginx -t
sudo systemctl reload nginx
pm2 save
~~~

On the approved public endpoint, verify a canonical service page, an Arabic URL, an old .php alias with a query string, a nonexistent URL, the crawl files and a booking flow using approved test details. Verify that Cloudflare serves the same HTML to ordinary and crawler user agents. Once the release passes those checks, disable the old Prerender.io worker route and purge relevant Cloudflare cache entries. Keep a copy of the edge configuration and prior release for rollback.

## Standalone option

Standalone is suitable for a smaller Linux runtime artifact built directly from the source checkout. Run the standalone build on Linux so the traced native dependencies match the server. Next.js expects the static and public directories to be copied alongside server.js.

~~~sh
cd "$FAJ_RELEASE_DIR"
npm ci --include=dev
NEXT_STANDALONE=1 npx next build
cp -a public .next/standalone/public
mkdir -p .next/standalone/.next
cp -a .next/static .next/standalone/.next/static
NEXT_STANDALONE=1 FAJ_RELEASE_DIR="$PWD" FAJ_PORT=3000 pm2 start deploy/ecosystem.config.cjs
~~~

## Rollback

Restore the saved Nginx configuration and its previous document root or upstream. Restart the previous process if its deployment used one. Restore the matching Cloudflare configuration and purge relevant cache entries. After the previous site passes smoke checks, stop the Next.js process.

~~~sh
sudo cp -a "$FAJ_PREVIOUS_NGINX_CONFIG" "$FAJ_ACTIVE_NGINX_CONFIG"
sudo nginx -t
sudo systemctl reload nginx
pm2 stop faj-next
~~~

For future Next.js releases, point the reverse proxy back to the previous healthy process. If the previous process needs restarting, start its ecosystem file with that release's directory and port. Retain the previous .next build and its matching assets during the rollout.

[Next.js self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting) · [PM2 CLI reference](https://pm2.keymetrics.io/docs/usage/commands/)
