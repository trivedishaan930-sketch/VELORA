# VELORA — Brand, Canonical Domain & Search Console Migration Plan

**Decision date:** 29 November 2026  
**Status:** Founder-approved sequencing decision; migration not started  
**Current working brand:** VELORA (not final legal/trademark clearance)  
**Current production origin:** https://velora-75y.pages.dev/  
**Existing Cloudflare Pages project:** velora  
**GitHub repository:** trivedishaan930-sketch/VELORA  
**OpenSEO project ID:** 18e3573d-194a-4456-ad0e-0ca4f7dac95d

---

## 1. Founder decision and immediate rule

The founder has decided not to add the temporary `pages.dev` URL-prefix property to Google Search Console at this stage. Search Console verification, OpenSEO property binding and the first organic-performance baseline are deferred until:

1. the final public brand name is approved;
2. trademark/name clearance has been reviewed for the intended markets;
3. the final custom domain is acquired/controlled and selected as the canonical host;
4. that domain is connected and HTTPS is active on Cloudflare Pages; and
5. the rebranded public release passes its route, metadata, privacy and PWA acceptance checks.

Until then, use `pages.dev` for development and preview/testing. Do not create a temporary Search Console property merely to tick an account-setup box. Do not infer that Google is not crawling or indexing the temporary hostname: the current site is public and its robots policy allows crawling. Search/indexing status remains unknown without Search Console evidence.

## 2. Keep four identifiers separate

These identifiers serve different purposes and must not be changed together automatically:

| Identifier | Current value | Future handling |
|---|---|---|
| Public brand name | VELORA (working name) | Founder-approved replacement after legal/name review |
| Canonical public domain | `velora-75y.pages.dev` (temporary) | Founder-owned custom domain; exact name not selected |
| GitHub repository slug | `trivedishaan930-sketch/VELORA` | May remain as internal engineering history; optional later rename |
| Cloudflare Pages project name | `velora` | Keep stable unless there is an operational reason to recreate/rename the project |

A public brand change does not require the GitHub repository or Cloudflare Pages project to have the same name. Keeping infrastructure identifiers stable reduces risk and avoids unnecessary service recreation.

## 3. Current Cloudflare facts — important naming distinction

The current deployment is:

- Cloudflare Pages **project name:** `velora`
- Current generated production hostname: `https://velora-75y.pages.dev/`
- The similar `https://velora.pages.dev/` hostname is a separate, unrelated cosmetics storefront. Do not use it and do not deploy to it.
- The GitHub deployment workflow targets project name `velora`, not hostname `velora-75y`.

Cloudflare's current Pages documentation states that a generated `*.pages.dev` subdomain cannot be changed in place. Changing that generated subdomain requires deleting the existing project and creating a new one. **Do not delete/recreate the existing production project for a branding change.**

The preferred long-term option is to keep the existing Pages project and attach a custom domain to it. Cloudflare Pages supports custom apex domains and subdomains. An apex domain requires the domain to be a Cloudflare zone with nameservers configured to Cloudflare; a subdomain can be connected by the provider's CNAME process. The custom domain must be added through the Pages project's Custom domains flow—adding only a DNS CNAME without associating it in Pages can fail.

Cloudflare's setup documentation:
- Custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Pages known issues (generated `pages.dev` subdomains): https://developers.cloudflare.com/pages/platform/known-issues/
- Redirect a Pages hostname to a custom domain: https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/

## 4. What is now technically prepared

The repository now contains `site.config.json` as the shared source for:
- `siteOrigin`: current canonical public origin;
- `replaceableOrigins`: known old origins that the build may safely replace in public metadata;
- `cloudflarePagesProject`: stable Cloudflare deployment project identifier.

The build and checks support the `SITE_ORIGIN` environment override. During build, all 15 public HTML routes are rebased to the selected canonical origin in:
- `rel="canonical"`;
- Open Graph `og:url`;
- absolute URLs in JSON-LD / structured data.

The same canonical origin is used to generate `robots.txt` and `sitemap.xml`. GitHub quality checks run both at the configured current origin and at a synthetic alternate host, proving that changing the origin does not leave the previous host embedded in the built HTML metadata.

This is migration preparation only. The current configured origin remains `https://velora-75y.pages.dev`; there is no new domain attached and no public brand text has been renamed.

## 5. Public brand replacement scope

When the final name is selected, update the visitor-facing brand consistently. Audit and replace where appropriate:

1. Homepage and every route: visible wordmark/text, headings, page titles, descriptions, footer, navigation, editorial attribution and organization references.
2. SEO metadata: canonical URLs, Open Graph/Twitter names and URLs, JSON-LD Organization/WebSite/Article publisher data, favicon and share images.
3. PWA identity: `manifest.webmanifest` name/short name/description, icon artwork, and any install prompt text. Bump the Service Worker cache version after changing cached brand assets.
4. Policy pages: Privacy, Terms, Safety, copyright/ownership language and any contact/support identity.
5. Supporting surfaces: product admin labels, README, public docs, social/affiliate disclosures, OpenSEO project context and any public partner profiles.
6. Search/monitoring: final Search Console property, sitemap, OpenSEO target URL, crawl/audit project context and saved report templates.

Do not blindly replace every occurrence of the old name in Git history, code comments, internal database identifiers or repository slug. Preserve traceability and avoid changing a working internal service name without a clear need. Public customer-facing identity and technical identifiers are separate decisions.

## 6. Domain cutover runbook — execute only after founder approves the exact domain

### Phase A — before buying/connecting

- Check domain availability and price with the chosen registrar at the time of purchase.
- Review trademark and confusingly similar brand use for India and intended international markets.
- Check matching social handles and spelling/pronunciation.
- Founder explicitly approves the final name, domain, registrar, budget and ownership account. No domain is bought or paid for without this approval.

### Phase B — connect without deleting the current Pages project

1. Add the approved custom domain under Cloudflare Workers & Pages → existing project `velora` → Custom domains.
2. Complete the DNS/nameserver or CNAME steps Cloudflare provides.
3. Wait for the custom domain's HTTPS certificate/activation, then test it directly.
4. Keep the current `pages.dev` deployment working during validation.
5. Update `site.config.json`'s `siteOrigin` to the approved HTTPS origin in a reviewed PR. Keep the old host in `replaceableOrigins` so stale hard-coded source metadata is rewritten.
6. Deploy; verify canonical/OG/JSON-LD URLs, robots, sitemap, all 15 routes, navigation, API health, product API's expected setup response and browser QA on the new host.
7. Confirm all important old route paths map one-to-one to their new-domain equivalents. Do not send every old URL to the new homepage.

### Phase C — brand/PWA QA

- Replace public-facing brand copy and visual assets only after the name is final.
- Update app manifest and icon artwork.
- Bump Service Worker cache version after cached assets/branding change.
- Test install/update flows, saved-list behavior and offline pages on real Android Chrome.
- Explain that browser `localStorage`, Cache Storage, service-worker registrations and installed PWAs are origin-scoped. Saved plans, budgets and checklists on the old host do not automatically move to the new host. Do not migrate personal data server-side or promise it will transfer. Any user-controlled export/import requires separate privacy notice and testing.

### Phase D — old-host redirects

Once the new domain is stable:
- Add a permanent path-preserving redirect from `https://velora-75y.pages.dev/<path>` to the equivalent new-domain path, preserving query strings where appropriate.
- Cloudflare documents Bulk Redirects for `pages.dev` to custom-domain redirection. Configure it only after the custom domain is attached and verified.
- Test the homepage, all 15 old URL paths, query strings, 404s, trailing slash behavior and redirect chains.
- Do not redirect unrelated/missing routes to the homepage.
- Maintain redirects for at least one year; Google recommends maintaining redirects for as long as possible during URL migrations.

Cloudflare redirect documentation: https://developers.cloudflare.com/pages/how-to/redirect-to-custom-domain/

## 7. Search Console and OpenSEO — start after the final canonical domain is live

1. Create and verify the final domain's Search Console property. Prefer a Domain property if the founder controls DNS and can publish the verification TXT record; otherwise use the appropriate URL-prefix property.
2. Confirm ownership and the exact canonical protocol/host.
3. Submit `https://<final-domain>/sitemap.xml`.
4. Connect this verified property to the existing OpenSEO project; retain the existing project ID unless there is a compelling reason for a new project.
5. Run a fresh technical crawl/audit on the new canonical host and inspect the important landing pages.
6. Record the first genuine Search Console performance baseline: clicks, impressions, CTR, queries, pages, countries and devices. No traffic, ranking or indexing claims before this data exists.
7. If the old URL property was never verified, do not invent an old-domain performance baseline. At the actual move, check Google's then-current Change of Address eligibility in Search Console. Google's documented tool is intended for domain-level site moves; do not assume it is available for a shared `pages.dev` URL-prefix property. Permanent redirects, the new sitemap and monitoring are still required.

Google's official migration references:
- Move a site with URL changes: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Change of Address tool: https://support.google.com/webmasters/answer/9370220
- Redirects and Google Search: https://developers.google.com/search/docs/crawling-indexing/301-redirects



## 9. Founder-approved free Pages-project rebrand route (29 November 2026)

The founder has clarified that custom-domain purchase is not affordable and approved a separate Cloudflare Pages project as the eventual rebrand destination. This supersedes the earlier recommendation to wait for a paid custom domain; a custom domain is not required to publish on a free *.pages.dev host.

Cloudflare's current Pages Free documentation lists a limit of 100 projects per account. Wrangler provides the `wrangler pages project create <PROJECT-NAME>` and `wrangler pages deploy dist --project-name=<PROJECT-NAME> --branch=main` commands. The direct-upload guide says a newly created project is served at `<PROJECT_NAME>.pages.dev`; if the requested name is already taken, Cloudflare may append random characters. Confirm the account's actual available project count and chosen slug at creation time. Official references:
- Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Wrangler Pages commands: https://developers.cloudflare.com/workers/wrangler/commands/pages/
- Direct Upload: https://developers.cloudflare.com/pages/get-started/direct-upload/

**Recommended execution sequence:**
1. Complete legal/market brand screening and choose the exact brand spelling. No brand finalist is currently selected. ELAROVA has been removed after further exact-name/business-use screening. See docs/BRAND-NAME-SCREENING-2026-11-29.md for dated evidence and screened-out candidates.
2. Change only the internal deployment configuration/project name in a reviewed PR after the new name is selected.
3. Create the new Pages project with the final slug and production branch main; use the existing GitHub repository's complete dist/ artifact and Pages Functions through Wrangler Direct Upload from GitHub Actions. Do not manually copy a partial subset of files.
4. Review project-level environment variables and bindings. Current production health reports databaseConfigured=false and amazonCreatorsApiConfigured=false; no D1 visitor trip-plan database is configured. Any future non-empty secret/binding must be migrated deliberately and securely, never copied into source control.
5. Deploy to the new *.pages.dev host and verify all public routes, Functions/API health and product setup responses, canonical/social/schema metadata, robots, sitemap, headers, assets, service worker, PWA installation, desktop/mobile browser suite and real Android Chrome.
6. Change canonical origin to the new pages.dev host and update deployment workflow only after new project passes complete acceptance. Create/verify final GSC URL-prefix property only after this canonical switch; keep current site indexable until cutover.
7. Preserve the old pages.dev project as a path-preserving redirect shell while old search results/bookmarks transition. Do not delete immediately after deployment: deletion removes the old host's ability to return 301 responses. Retire only after an explicit migration and saved-data/PWA decision.

**Data/PWA warning:** localStorage, saved experience plans, checklists, Compass blueprints, service-worker caches and installed PWAs are origin-scoped. The new project has a different origin, so these items do not automatically transfer. Current export functions are user-controlled copy-out; do not silently upload visitor data to D1 or claim automatic migration.

**Important distinction:** Cloudflare Pages project name, public pages.dev hostname, public brand name and GitHub repository slug are different identifiers. Keep the existing GitHub repository as the source of truth; do not delete or rename it simply to create a new Pages project.

## 10. Explicitly not done

- No domain has been purchased or selected.
- No trademark clearance or legal opinion is claimed.
- No public brand text has been changed from VELORA.
- No Cloudflare Pages project has been deleted, recreated or renamed.
- No Search Console property has been created or connected.
- No new domain has been attached or redirected.
- No D1, Amazon API, account or visitor trip-data configuration has changed.

This document is the runbook for when the founder approves the final brand and canonical domain; it is not permission to buy a domain or perform an irreversible account operation.
