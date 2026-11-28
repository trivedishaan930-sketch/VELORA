# VELORA — Cloudflare deployment & backend setup

Recommended production stack (zero-cost-first):
- Frontend and static hosting: Cloudflare Pages connected to this GitHub repository.
- API/backend: Cloudflare Pages Functions (same origin; no separate server).
- Database: Cloudflare D1 (SQLite at the edge).
- Product catalogue: Amazon India Creators API from server-side Functions.
- Images: VELORA-owned artwork remains in public assets; Amazon product images are requested from Amazon and never downloaded or re-hosted by VELORA.

GitHub Pages is retained temporarily as a fallback during the move. GitHub says Pages is not intended or permitted as free hosting for an online business/e-commerce site whose primary purpose is facilitating commercial transactions or SaaS. Once Cloudflare Pages is live and verified, turn GitHub Pages off in repository settings and disable its deployment workflow.

## Free-tier fit (checked 24 November 2026)

| Service | Free allowance relevant to VELORA |
|---|---|
| Cloudflare Pages | 500 builds/month, one concurrent build, 20,000 files, 25 MiB per asset |
| Workers Free (Pages Functions count toward it) | 100,000 requests/day, 10 ms CPU per request |
| D1 Free | 5 million rows read/day, 100,000 rows written/day, 5 GB total storage/account, 500 MB max per database, 10 databases/account |

Static site requests do not invoke Functions unless the URL matches the Functions route. Keep APIs small and cache Amazon catalog responses. D1's 500 MB per-database maximum is enough for the initial curated catalogue, but this is not an unlimited free tier; monitor usage and move to a paid plan or another SQL service when traffic/data require it.

Official limits:
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.cloudflare.com/pages/functions/bindings/

## 1. Existing Cloudflare Pages project and deployment target

The currently verified public VELORA deployment is `https://velora-75y.pages.dev/`. The existing Cloudflare Pages **project name is `velora`**; its configured `pages.dev` production hostname is `velora-75y.pages.dev`. These are distinct identifiers in this account. The separate URL `https://velora.pages.dev/` has been observed serving an unrelated cosmetics storefront. Do not confuse that hostname with the existing Pages project named `velora`, and do not deploy to the hostname `velora.pages.dev`.

The GitHub workflow `.github/workflows/cloudflare.yml` builds this repository and deploys branch `main` to the existing Cloudflare Pages project **`velora`**. It uses the GitHub repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. The workflow is triggered by pushes to `main` and can also be run manually. It deliberately does not create a Pages project: if the verified project or credentials are unavailable, deployment should fail visibly rather than silently creating or targeting a different project. The 25 Nov 2026 GitHub Actions history confirms a successful deployment using `--project-name=velora`, with a deployment URL under `velora-75y.pages.dev`; a later failure occurred only after the workflow incorrectly targeted `velora-75y` as the project name.

The canonical public origin is controlled by `site.config.json` (`siteOrigin`). Both `scripts/build.mjs` and `scripts/check.mjs` read this shared setting; the optional `SITE_ORIGIN` environment variable overrides it for a controlled build/test. During build, all 15 public HTML routes' canonical URLs, Open Graph URLs and absolute structured-data URLs are rebased to that origin, while `robots.txt` and `sitemap.xml` are generated from the same value. CI also builds against a synthetic alternate origin to prove a future domain cutover will not leave the old host in public metadata.

The existing Pages project name (`velora`) is a separate internal deployment identifier, not the public brand or public canonical domain. Keep this project and its Functions configuration when attaching a final custom domain; do not delete/recreate it just to change the public brand. Cloudflare's current Pages documentation says the generated `*.pages.dev` subdomain cannot be changed in place; changing that subdomain requires deleting the project and creating a new one. That is not the recommended path for VELORA. Add the founder-owned custom domain to this existing Pages project through the Cloudflare Pages dashboard first, confirm HTTPS is active, and only then change `site.config.json`'s `siteOrigin` in a reviewed PR. The old `pages.dev` hostname can be redirected to the custom domain later with a path-preserving permanent redirect, after redirect and PWA acceptance testing.

Do not alter Search Console until the final public brand and canonical domain are approved and live. At that point verify the new domain/property, submit the new sitemap and monitor the migration. A Search Console property is not a prerequisite for Google to crawl a public, indexable site.

Do not create a second app or change GitHub repository ownership. Cloudflare Pages is now the production host. The post-deployment smoke test confirms the live homepage, canonical, robots, sitemap and API health endpoint. The older GitHub Pages workflow has been changed to manual-only and is not an active production path.

## 2. D1 permissions and safe inventory check

The Pages deployment token currently works for the Cloudflare Pages project, but the read-only D1 inventory command failed with Cloudflare API error `10000` on the D1 databases endpoint. The token can deploy Pages; it has not been shown to have D1 read access.

Cloudflare's permission list separates **D1 Read** (read access to D1) from **D1 Edit** (write access to D1). For the lowest-privilege setup:

1. Keep `CLOUDFLARE_API_TOKEN` for the Cloudflare Pages deployment workflow. Do not broaden it simply to make the D1 listing work.
2. In Cloudflare, create a separate API token restricted to the VELORA account with the **D1 Read** permission only.
3. Save that token as the GitHub repository Actions secret `CLOUDFLARE_D1_READ_TOKEN`. Never paste the token into chat or commit it to Git.
4. Open GitHub Actions → **Inspect Cloudflare D1 inventory** → Run workflow. The workflow is manual-only and uses that separate read-only token to list database names/IDs.
5. Do not grant D1 Edit until the inventory confirms what exists and a specific database operation is approved. If a database must be created or changed through the API, D1 Edit is the write permission; keep it separate from read-only diagnosis.

Official permission reference: https://developers.cloudflare.com/fundamentals/api/reference/permissions/

## 3. Create and bind the D1 database

1. In Cloudflare go to Storage & Databases, D1 SQL Database, Create database.
2. Name it velora-production.
3. Open the Pages project, Settings, Functions, D1 database bindings, Add binding.
4. Set the variable name to exactly DB and choose velora-production.
5. Save and redeploy the Pages project.
6. Open the D1 database's SQL Console and run the contents of migrations/0001_initial.sql.

The migration creates two permanent catalogue tables (featured ASINs and short-lived product cache) plus a one-row API rate-limit table. It does not store customer accounts, payment data or personal travel profiles.

## 4. Add secrets — never commit them to GitHub

In the Pages project go to Settings, Variables and Secrets, Add. Create these as encrypted Secrets (not plain variables):
- AMAZON_CLIENT_ID
- AMAZON_CLIENT_SECRET
- AMAZON_PARTNER_TAG
- VELORA_ADMIN_TOKEN

Add AMAZON_CREDENTIAL_VERSION as a plain variable using the exact Credential Version shown when the Amazon application credentials are created. Amazon's current locale table lists IN under the EU token endpoint group (version 3.2); still use the version assigned to the actual credentials. AMAZON_MARKETPLACE may be set to www.amazon.in (the code defaults to it).

Generate a strong random VELORA_ADMIN_TOKEN (at least 32 random characters) in a password manager. Do not paste it into chat, GitHub files, screenshots, email or WhatsApp. Use it only in the password field on the private product-admin page. The page keeps it in memory for the current tab and does not save it in local storage.

## 5. Amazon India — exact integration and eligibility

The integration uses the current Creators API, not the deprecated PA-API 5 endpoint. Amazon says Creators API access requires:
- a valid Amazon Associates account for the India marketplace;
- at least 10 qualifying sales in the trailing 30 days;
- Creators API registration and generated credentials.

Amazon documents OAuth 2.0 Client Credentials. India is in credential version 3.2's authentication region; token endpoint is https://api.amazon.co.uk/auth/o2/token. Catalog calls use https://creatorsapi.amazon/catalog/v1/searchItems and getItems, with x-marketplace: www.amazon.in.

Official references:
- https://affiliate-program.amazon.in/creatorsapi/docs/en-us/introduction
- https://affiliate-program.amazon.in/creatorsapi/docs/en-us/get-started/using-curl
- https://affiliate-program.amazon.in/creatorsapi/docs/en-us/api-reference/operations/search-items
- https://affiliate-program.amazon.in/creatorsapi/docs/en-us/concepts/best-programming-practices
- https://affiliate-program.amazon.in/help/operating/agreement/

Important:
- An Associates account alone does not prove Creators API access. Check the Creators API registration/credentials page in Associates Central.
- Amazon's API rate is initially up to 1 request/second and up to 8,640/day for the first 30 days; limits are adjusted based on shipped revenue and access can lapse after 30 days without qualifying referred sales.
- The importer stores only ASINs and editorial category permanently. Titles and image URLs are cached for 23 hours and refreshed from Amazon; product images are hot-linked from Amazon, never copied into VELORA storage. Offers/prices are deliberately not requested or displayed at launch.
- VELORA does not scrape Amazon pages. If Creators API eligibility is not active, the product importer will show a clear setup/eligibility message; do not use scraping or third-party product feeds without permission.
- Amazon requires the prominent site disclosure: "As an Amazon Associate I earn from qualifying purchases." A link-level disclosure such as "(paid link)" is also displayed near product links.
- Product advertising content must carry Amazon's required content disclaimer in plain view. The VELORA product section includes it.

## 6. Test after setup

Open these on the verified Cloudflare site https://velora-75y.pages.dev/:
- /api/health — should report databaseConfigured: true and amazonCreatorsApiConfigured: true when secrets are set.
- /api/products — should return {"products":[]} until products are selected in the admin page.
- /admin-products.html — enter the admin token, search products and click Add to VELORA. Product title/image/link are pulled automatically; only ASIN/category are retained in the permanent catalogue table.
- Main page, The VELORA Shop Edit — should show curated products after they are added.

If API access is unavailable, no live product links will be shown. Keep the product section in its honest "being prepared" state until access is verified.

## 7. Deployment cutover

Cloudflare Pages is the verified production deployment. The GitHub Pages workflow is now manual-only; it does not deploy on pushes to main. When the founder no longer needs the legacy fallback, disable GitHub Pages under repository Settings → Pages as a separate account-level cleanup. A custom domain is optional; if one is attached, update the canonical URL, social metadata and SITE_ORIGIN together, then re-run the production smoke tests.

No paid Cloudflare plan, paid database, paid ads or new affiliate account is required for this initial architecture. Upgrade only when actual use or reliability needs justify it.
