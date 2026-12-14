# Google Search setup for escortsgirls.in

**Current status:** `https://escortsgirls.in/` resolves to Wix and returns HTTP 404, not this Next.js application. This sandbox has no access to the domain's DNS, Wix account, production host or Google Search Console property, so it cannot publish the app at that domain or make Google index it. The temporary `.e2b.app` preview remains intentionally **noindex**.

## 1. Point escortsgirls.in at the production app

Deploy with `DEPLOYMENT.md` on a permanent HTTPS host. Replace the current Wix DNS records for both `escortsgirls.in` and `www.escortsgirls.in` with the records required by that host (for a VPS, point the apex A/AAAA records to its public IP and `www` to the same host). The supplied Caddy configuration redirects `www` to the apex. Set the server-side `SITE_URL=https://escortsgirls.in`. Ensure `https://escortsgirls.in/` returns the app with HTTP 200 before submitting anything to Google.

Run `node scripts/check-live.mjs https://escortsgirls.in` after DNS and HTTPS are working. It checks health, self-canonicals, indexability, `robots.txt` and `sitemap.xml` on the actual domain. Do not submit the temporary preview URL.

## 2. Verify domain ownership in Search Console

Create a [Google Search Console](https://search.google.com/search-console/) **Domain property** for `escortsgirls.in` and add Google's DNS TXT record at the domain's DNS provider. A Domain property covers both www and non-www variants. Alternatively, a URL-prefix property for `https://escortsgirls.in/` can use Google's meta-tag verification: set the server-side `GOOGLE_SITE_VERIFICATION` variable to the token value (not the full HTML tag), redeploy and click **Verify**. The app emits the verification meta tag when configured.

## 3. Submit the production sitemap

In Search Console's **Sitemaps** report for the verified property, submit `https://escortsgirls.in/sitemap.xml`. Production `robots.txt` also links to that sitemap. The sitemap lists canonical city guides and excludes `/cities/coimbatore`, which redirects to the homepage. City-keyword paths such as the previously indexed `/bengaluru-escorts` permanently redirect to the matching `/cities/bengaluru` guide after the domain is moved. Google must recrawl the old URL before it may update its result; a redirect does not guarantee transfer of rankings.

If an authorised OAuth access token with the `https://www.googleapis.com/auth/webmasters` scope is available, `scripts/submit-sitemap.mjs` can submit the sitemap through Google's supported Sitemaps API. Use `SITE_URL=https://escortsgirls.in`; for the Domain property set `GSC_PROPERTY=sc-domain:escortsgirls.in`, and supply `GSC_ACCESS_TOKEN` only in the shell running the command. `--dry-run` checks the live site without calling Google. Never commit the token. Successful submission does **not** mean the pages are indexed.

## 4. Inspect and monitor

Use **URL Inspection → Test live URL** for `https://escortsgirls.in/`, `/cities` and a few important city guides. If eligible, request indexing for a small number of priority URLs and use the sitemap for the rest. Review Search Console's Page indexing report for crawl, canonical, quality and manual-action issues. Google may take days or weeks and may choose not to index a page.

## Important limitations

- Google alone decides whether and when pages appear or rank. A domain, sitemap and request do not guarantee indexing.
- Google's [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/quickstart) is for `JobPosting` and livestream `BroadcastEvent` pages, not these city guides.
- The current portraits and profiles are illustrative, not live availability. Real claims require current, consented information; thin doorway pages and keyword stuffing can harm search performance.
- Adult-oriented content may be limited by SafeSearch and other Google policies. Review applicable laws and platform rules before promoting real listings.
