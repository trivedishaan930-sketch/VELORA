# VELORA Visitor-Journey QA & Activation Gates

**Review date:** 29 November 2026  
**Production site:** https://velora-75y.pages.dev/  
**Repository baseline after QA release:** `56246a872a301a461d0505ec56806e76bbc17429`

## 1. Evidence boundary

This pass combines current GitHub source, a successful Cloudflare production deployment/smoke run, OpenSEO connection status, and new Playwright browser automation.

The earlier interactive browser attempt was blocked by the connected TinyFish wallet (negative USD 0.072); no top-up or purchase was made. Instead, PR #16 added a reproducible GitHub-hosted Playwright Chromium suite and a pre-merge plus post-deployment gate.

The browser tests use desktop Chromium and mobile viewport emulation at 390×844 and 360×800. They are real browser interactions, but **not** physical Android Chrome, a founder-device screenshot session or actual hardware/offline acceptance. Keep those device tasks separate and pending.

## 2. Confirmed release baseline

- Repository is public, default branch `main`, with authorised push permissions.
- At the start of this review, main was `229feb52e5aa092e029b94f4cde5ac88b0a49d35`; no open PRs were returned.
- Production deployment/smoke/browser workflow run `46180937723` on main commit `56246a872a301a461d0505ec56806e76bbc17429`: completed successfully. Main quality run `46180937689` also passed.
- Service Worker is `velora-shell-v15`; source-level handler tests cover API/admin bypass, Authorization and no-store request bypass, public asset caching, and exclusion of private/no-store/Vary-star responses.
- Previous OpenSEO crawl `e7d27014-9852-4876-befa-a76885cb1aec`: 15/15 sitemap pages HTTP 200, one H1 each, zero missing image alt and zero crawl issues. This is a crawl result, not Lighthouse or device QA.
- New browser QA: PR run `46180760632` and production run `46180937723` both passed with 12 passed / 3 intentional skips. All 15 published routes loaded at desktop 1440×900 and mobile-emulated 390×844 / 360×800, with one H1, no horizontal overflow and no uncaught page errors. The interactive planner → budget → checklist flow, mobile menu, Style Studio and desktop cached Travel offline navigation passed. Reports are retained as GitHub Actions artifacts.

## 3. Visitor journey review matrix

| Journey | Source-level status | Device/browser evidence still required |
|---|---|---|
| Homepage → primary navigation → Experiences | Automated Chromium navigation checks pass; mobile menu → Travel link passes at 390/360 viewports | Physical-device tap targets, visual screenshot and back-navigation review |
| Experiences planner → generated plan → budget | End-to-end Chromium test passes, including local budget ceiling/currency handoff and local draft save/load | Physical-device native keyboard/date/number controls and storage-denied behavior |
| Budget → preparation checklists | End-to-end Chromium test passes; handoff contents restricted to destination, days, travellers and selected checklist path; checklist persists after reload | Physical-device back/reload, reset and storage-denied behavior |
| Style studio → style result | Local form handler exists | Small viewport layout, keyboard and screen-reader feedback |
| Journal index → stories | Separate crawlable pages exist | Images, article reading layout, navigation return |
| Policy pages → planning CTA | Five stale planner URLs were identified and are being corrected | Confirm all policy links reach the current planner |
| PWA install → offline navigation | Desktop Chromium v15 worker test loads cached Travel after simulated network loss | Actual installation, airplane mode and cache-update behavior on a physical Android device |
| Saved items and export | Browser-local code exists | Storage denied/private mode, export file behaviour, clearing data |

## 4. Finding corrected in this change

The planner moved from the old homepage section to `/experiences/#plannerForm`, but five cross-page calls-to-action still linked to the retired `/#planner` fragment:
- `/travel/`
- `/travel/budget-planner/`
- `/privacy/`
- `/terms/`
- `/safety/`

This makes those CTAs land on the homepage without the intended planner section. They are being replaced with the current Experiences planner URL.

A repository regression check is being added to resolve same-origin fragment links against the known published page map and verify the referenced ID exists. This should catch similar defects when a component moves across routes.

## 5. Data and privacy review

Current design remains browser-first:
- Experience plans, saved items, style inputs, travel checklists, budget drafts and one-time handoffs use browser storage.
- The privacy page describes those local storage paths and says the app does not send trip-plan or budget details to VELORA's application server.
- The API is a separate catalogue foundation; its D1 binding is not currently configured. Do not store visitor trip plans in D1 without a fresh data minimisation, retention, consent, security and privacy review.
- Service Worker v15 excludes API routes and authenticated/no-store requests from its cache policy. This is client-side cache isolation, not a substitute for server-side authentication or authorisation.

## 6. Search Console activation gate

The connected Google account currently exposes zero Search Console properties. Organic clicks, impressions, query coverage, URL Inspection and indexing status are therefore unknown.

Founder action:
1. Create a URL-prefix Search Console property for `https://velora-75y.pages.dev/` at https://search.google.com/search-console/welcome.
2. Verify ownership using a supported method; do not share verification tokens or account credentials in chat.
3. Connect that verified property to OpenSEO.
4. Only then establish a search-performance baseline and prioritise content using first-party query/page data.

Do not interpret absence of a connected property as proof that Google has not indexed the site.

## 7. Backend activation gates

The last verified live API state was:
- `/api/health`: `ok=true`
- `databaseConfigured=false`
- `amazonCreatorsApiConfigured=false`
- `/api/products`: expected HTTP 503 setup response because D1 is absent.

The repo contains `migrations/0001_initial.sql` and a Cloudflare setup guide. When approved by the founder:
1. Create the D1 database `velora-production` in the correct Cloudflare account.
2. Add a Pages Functions D1 binding named exactly `DB` to Pages project `velora`.
3. Apply the reviewed migration.
4. Redeploy and confirm `databaseConfigured=true` and expected read/write behaviour.
5. Keep Amazon API credentials as server-side encrypted secrets only, and configure only after Associates/Creators API eligibility and terms are confirmed.

D1 is currently designed for the curated catalogue and API rate limits, not customer profiles, bookings or saved trip accounts. Do not expand schema to personal data as part of basic activation.

## 8. Android device acceptance checklist

On the founder's Android phone using Chrome:
- Open the production URL while online and refresh once to install/activate the current worker.
- Confirm homepage, Travel, Experiences, Budget Planner, Style, Journal and policy navigation.
- Complete one generic sample itinerary and continue to budget; confirm one-time values transfer only on the device.
- Save a draft, reopen it, export it, then clear the test data.
- Check the experience planner and budget pages at 360 px and 390 px widths for horizontal overflow, clipped buttons and unreadable controls.
- Confirm every CTA and browser Back action behaves as expected.
- Check Settings/site information for service worker/storage state if available.
- With the site already warmed, enable airplane mode and load Travel, Experiences, Budget Planner and at least one Journal page. Record any missing page/image and return online before testing updates.
- Repeat after a cache version change to confirm an update does not leave stale routes.

Record device model, Android version, Chrome version, viewport, date, worker/cache version, result and screenshot for each failure. Do not enter real personal information into the prototype.

## 9. Exit criteria

The automated browser gate is now implemented and passed on the current production commit. Full visitor/device acceptance is complete only after:
- Automated route/fragment/asset/API checks pass.
- Playwright Chromium desktop and 390/360 mobile-emulated route/interaction tests pass after deployment.
- Physical Android Chrome walkthroughs and screenshots pass at the agreed viewports.
- PWA v15 installation and airplane-mode navigation pass on at least one real Android device.
- No unexplained browser-console errors or broken links remain on the physical device.
- Privacy notice matches actual browser/network behavior and local-only data boundaries.
- Search Console property is verified before organic performance claims.
- D1 activation is separately approved, migrated and production-smoke tested.

Until the physical-device, Search Console and backend gates are complete, label them pending rather than complete.


## 10. Playwright Chromium acceptance — verified 29 November 2026

### Implementation

PR #16 merged as `56246a872a301a461d0505ec56806e76bbc17429` and introduced:
- Pinned `@playwright/test 1.63.0`.
- `playwright.config.js` with desktop Chromium at 1440×900 and mobile viewport emulation at 390×844 and 360×800.
- `tests/browser/visitor-journey.spec.js`.
- `.github/workflows/browser-qa.yml` to test relevant PRs against the current production site before merge.
- A Cloudflare workflow step that repeats the browser suite after production deployment and existing live smoke tests.
- HTML test report / trace artifacts retained for 14 days.

### Evidence

| Stage | Run | Result |
|---|---:|---|
| PR quality checks | 46180760621 | Passed |
| Pre-merge browser QA | 46180760632 | 12 passed, 3 intentional skips (48.7 s) |
| Main quality checks | 46180937689 | Passed |
| Deploy + production smoke + browser QA | 46180937723 | Passed; 12 passed, 3 intentional skips (48.8 s) |

The three skips are the desktop-only offline cache test not being repeated in the two mobile viewport projects. The desktop offline test passed.

### What the browser suite proves

- All 15 published sitemap routes returned HTTP 200 and exactly one H1.
- No horizontal overflow at 1440×900, 390×844 or 360×800, and no uncaught page errors during the route sweep.
- Mobile menu opens and its Travel link navigates correctly on both mobile emulated viewports.
- The planner produces a 3-day outline, saves the plan locally, hands context to the budget tool, calculates INR total ₹28,270 from the test inputs, and saves/loads a local budget draft.
- The next-step handoff to India Arrival Ready contains only timestamp/version, destination, trip days, traveller count and chosen path; it does not include cost/budget fields.
- The selected checklist displays the context and retains a checked item after reload.
- Style Studio returns styling notes.
- Desktop Chromium installs/activates the service worker and opens the cached Travel route after network loss.

### What it does not prove

- It does not prove real Chrome Android behavior, a physical 360/390 px device rendering, touch ergonomics, OEM browser differences or a founder-device screenshot/console walkthrough.
- The desktop offline browser simulation is not a substitute for airplane-mode acceptance on a real phone.
- It does not connect Google Search Console, enable D1/Amazon, or create India domestic routes/features.

Physical-device acceptance and founder-side Search Console ownership remain pending.
