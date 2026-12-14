# Production launch for escortsgirls.in

**Current status:** `escortsgirls.in` resolves to Wix and returns HTTP 404. It is not serving this application. The sandbox has no DNS, Wix, deployment or Google Search Console access; its platform preview is not a permanent custom-domain deployment.

## Option A: one server with Docker Compose and automatic HTTPS

1. Put this repository on a server with Docker Compose. Replace the current Wix DNS records: point the apex `escortsgirls.in` A/AAAA records and the `www` record to that host, and allow inbound TCP ports 80 and 443. Caddy redirects `www.escortsgirls.in` to the canonical apex domain.
2. Copy `.env.deploy.example` to `.env.deploy`. `DOMAIN=escortsgirls.in` is already set; replace `POSTGRES_PASSWORD` with a long random URL-safe value. To enable direct WhatsApp chat, set optional `WHATSAPP_NUMBER` to the full international number with country code and digits only. If blank, the floating widget offers the private enquiry form. Do not commit `.env.deploy`.
3. From the project root, start the stack:

   ```bash
   docker compose --env-file .env.deploy up -d --build
   ```

4. The app waits for PostgreSQL, applies the versioned Drizzle migration and starts Next.js. Caddy obtains and renews the HTTPS certificate. Confirm the actual domain responds with this application:

   ```bash
   docker compose --env-file .env.deploy ps
   curl -fsS https://escortsgirls.in/api/health
   curl -fsS https://escortsgirls.in/sitemap.xml
   node scripts/check-live.mjs https://escortsgirls.in
   ```

5. Keep regular database backups. For example:

   ```bash
   docker compose --env-file .env.deploy exec -T db pg_dump -U app app_db > backup.sql
   ```

   Store backups securely and test restoration separately. PostgreSQL data and Caddy certificates are kept in named Docker volumes.

## Option B: managed Next.js hosting and managed PostgreSQL

Set these **server-side** environment variables on the host:

- `DATABASE_URL`: the production PostgreSQL connection string, with SSL when your provider requires it.
- `SITE_URL`: `https://escortsgirls.in` (the canonical HTTPS origin, with no path).
- `WHATSAPP_NUMBER` (optional): full international recipient number, digits only; otherwise the widget falls back to the enquiry form.
- `GOOGLE_SITE_VERIFICATION` (optional): token from a Search Console URL-prefix meta-tag method; a Domain property can instead use DNS.

Install dependencies with `npm ci`. Before the first release, run `npx drizzle-kit migrate` against the production database. Build with `npm run build` and use the host's Next.js production runtime. Configure `escortsgirls.in` DNS and HTTPS with the hosting provider. Do not use `drizzle-kit push` as an automatic production startup step.

## Before public promotion

- Confirm `https://escortsgirls.in/` returns this site, not the current Wix 404, and that `/api/health` returns `{ "ok": true }`.
- Confirm an enquiry can be submitted and retrieved from PostgreSQL. Run `node scripts/check-live.mjs https://escortsgirls.in`.
- Confirm city pages self-canonicalise to `https://escortsgirls.in` and submit `https://escortsgirls.in/sitemap.xml` in Google Search Console.
- Replace illustrative profile portraits and copy with authorised, current information before claiming any real person's availability. The India city guides are informational and do not claim live listings or prices.
- Review applicable local laws, adult-content requirements, privacy notices, data retention and consent before publishing real listings. Google rankings are not guaranteed.
- Keep secrets out of Git and Docker build contexts. Rotate the database password if it is ever exposed.

For Search Console verification, sitemap submission and indexing checks, follow `GOOGLE_INDEXING.md`. Temporary platform previews are intentionally noindex.
