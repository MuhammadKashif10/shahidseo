# SEO Fix Report — 01_JUNKREMOVALSDUBAI (getjunkremovalsdubai.com)

**Date:** 2026-12-07 · **Baseline:** commit `193de23` + `SEO-AUDIT-REPORT.md` (unchanged) · **Environment:** local production build (`next build` + `next start -p 3100`), Next.js 16.2.7.
Nothing was committed, pushed or deployed. All measurements below are local lab measurements; no field (CrUX) data was available.

## 1. Executive summary

All 32 audit issues were worked on. **26 are fixed** in code. **5 are partially fixed**: the remaining work needs owner data or photography. **1 is an external dependency**: the redirect chain is set in Vercel domain settings.

- **Crawling.** Googlebot can now fetch CSS, JS and `/_next/image`. All 310 baseline URLs still return 200, and 22 crawlable pagination and category URLs were added.
- **Structured data.** There is now one business entity. The 49 fake `LocalBusiness` entities have become `Service` entities with `areaServed`. Every FAQ answer is server-rendered. Article schema has absolute images, real dates and an Organization author.
- **Content.**
  - All 10 service pages and 49 area pages were rewritten individually. The median main-content length rose from 388 to 1,041 words on service pages and from 359 to 835 on area pages.
  - Unsupported claims were removed and are now blocked at build time.
- **Performance.**
  - `/blog` HTML dropped **91.9%**, from 3.14 MB to 253 KB.
  - Lighthouse mobile performance rose from 42–72 to **83–86**.
  - Accessibility rose from 94–95 to **100** on all 5 templates.
- **Internal links.**
  - Pages with ≤2 internal referring pages fell from **107 to 8**. All 8 have 2 links, from paginated pages and niche posts.
  - Broken internal links fell from **7 to 0**.

### Score (same weights as the audit: Technical 22, Content 23, On-page 20, Schema 10, Performance 10, AI readiness 10, Images 5)

| Category | Weight | Reassessed | Basis |
|---|---|---|---|
| Technical | 22% | 92 | robots, sitemap lastmod, headers and broken links fixed. Apex redirect hop is left for Vercel settings. |
| Content | 23% | 78 | Money pages are rewritten. E-E-A-T is capped until the owner supplies credentials, reviews and real photos. |
| On-page | 20% | 92 | Titles/descriptions all ≤65/165, 0 heading jumps, `og:type=article`, no keywords meta. |
| Schema | 10% | 92 | Single `@id` graph, 0 JSON-LD errors. |
| Performance | 10% | 80 | Lab 83–86. Lab LCP is still 3.3–3.6 s, above the 2.5 s target. |
| AI readiness | 10% | 85 | Answer-first pages, all content server-rendered, llms.txt. |
| Images | 5% | 75 | No hotlinks and correct OG/icons. Hero images are still reused stock photos. |
| **Overall** | | **≈86 / 100** (was **62**) | |

The original audit published only the overall score. The category values above are a reassessment against the same issue list, not a third-party metric.

## 2. Status of all 32 issues

| ID | Status | What was done | Key files |
|---|---|---|---|
| TECH-01 | **Fixed** | Removed `Disallow: /_next/`. Only `/api/` is disallowed. | `app/robots.ts` |
| TECH-02 | **Fixed** | Fixed 7 broken links: 3 repointed and the `/areas/al-quoz` and `/areas/jebel-ali` links removed. Removed 6 invalid `relatedAreas`. The build now validates every internal Markdown link. | `data/blog.ts`, `scripts/seo-check.ts` |
| TECH-03 | **Fixed** | `lastmod` now comes from real content dates. `priority` and `changefreq` were removed. Pagination, category and image entries were added. | `app/sitemap.ts` |
| TECH-04 | **External dependency** | The redirect chain is set in Vercel → Domains (apex HTTP → `https://www.`). It cannot be done in code without risk. | — |
| TECH-05 | **Fixed (needs IDs)** | GA4 and GTM load from env variables. Phone and WhatsApp clicks are tracked as `generate_lead`. Google and Bing verification tags also come from env. No IDs were invented. | `components/analytics/*`, `app/layout.tsx`, `.env.example` |
| TECH-06 | **Fixed** | Removed the `Host:` directive. | `app/robots.ts` |
| TECH-07 | **Fixed** | Added nosniff, Referrer-Policy, X-Frame-Options and Permissions-Policy. CSP is sent as **Report-Only**. Set `poweredByHeader: false` and verified the headers on the local server. | `next.config.ts` |
| SD-01 | **Fixed** | FAQ uses native `<details>`, so all answers are in the HTML and work with the keyboard. Verified: the 4 answers on the service page are present in the HTML. | `components/sections/FAQList.tsx` |
| SD-02 | **Fixed** | One `HomeAndConstructionBusiness` with `@id /#organization`. Service and area pages use `Service` + `areaServed`. Placeholder postcode removed. The street address is emitted only once verified. Article author/publisher references now use the same type as the full entity, so one `@id` never carries two types. `legalName` and the trade-licence `identifier` were added (§8). | `lib/schema.ts`, `data/business.ts` |
| SD-03 | **Fixed** | Team bylines map to the Organization. Images are absolute URLs. `dateModified` uses `updatedAt` or `publishedAt`, never an artificial refresh. | `lib/schema.ts` |
| CONT-01 | **Fixed** | 10 service pages each have an answer-first summary, accepted and excluded items, process, preparation, disposal, pricing factors (no invented prices), FAQs, guides, areas and related services. | `data/services.ts`, `ServicePageTemplate.tsx` |
| CONT-02 | **Fixed** | The Contact page states there is no form and lists phone and WhatsApp, plus a "what to send" checklist. Contact, About and FAQ were rewritten. | `components/page-content/*` |
| LOC-01 | **Fixed** | 49 individually written area pages: overview, property types, access notes, area FAQs, nearby areas and guides. | `data/area-content/*`, `AreaPageTemplate.tsx` |
| LOC-02 | **Partially fixed** | NAP is centralised in `data/business.ts`. Unverified social links and the unverified office address were removed from display. The registered legal entity and trade licence are now **live** in the footer, About, Contact and schema (owner confirmed the operating relationship; see §8). GBP, Maps and reviews are intentionally not integrated (owner instruction). **Needs:** licence-registered address, logo/brand decision, renewed licence before 24 Dec 2026. | `data/business.ts`, `lib/licence.ts`, `BusinessCredentials.tsx` |
| EEAT-01 | **Partially fixed** | All unsupported claims (ISO, Dubai Municipality licensing/collaboration, AED 10M, 95/98%, 2018, 10k tons, tracking, 30 min, office address) were removed. The build now fails if they reappear. A verifiable DET trade licence (822242) is now shown in the footer, About and Contact and in schema, and hides itself automatically after the 24 Dec 2026 expiry (§8). **Needs:** the renewed licence and any other evidenced credentials (insurance, Dubai Municipality permit). | `docs/seo/OWNER-VERIFICATION-REQUIRED.md` |
| KW-01 | **Fixed** | The homepage owns "junk removal Dubai". The service page is re-angled to household mixed loads. Rubbish and same-day pages are scoped, and `/services` has a chooser table. | `data/services.ts`, `Home.tsx`, `Services.tsx` |
| KW-02 | **Fixed (no merges)** | 6 clusters with pillars. Distinct `seoTitle`s and on-page "More on…" blocks with angle anchors. Merge candidates are documented for a GSC-based decision. | `data/blog-clusters.ts`, `docs/seo/CANNIBALIZATION.md` |
| LINK-01 | **Fixed** | Hub-and-spoke linking:<br>• service pages link guides and data-selected areas<br>• area pages link nearby areas and guides<br>• articles link their cluster<br>• home links every service and area | templates |
| LINK-02 | **Fixed** | The "Sustainability Report" footer anchor was removed. The footer now lists all services, one area per region, the blog categories, and uses `<h2>`/`nav`. | `Footer.tsx` |
| PERF-01 | **Fixed** | Listings use a `BlogSummary` and server components only. Search loads a small JSON index on first use. `/blog` is 253 KB (was 3.14 MB) with 746 DOM nodes (was 6,792). | `components/page-content/Blog.tsx`, `components/blog/*` |
| PERF-02 | **Partially fixed** | 24-per-page server pagination plus category pages with self-canonicals. The article template is now a server component. Lab LCP fell from 6.2–7.7 s to 3.3–3.6 s but is still above 2.5 s. Field data is unknown. | `app/blog/page/[page]`, `app/blog/category/*` |
| PERF-03 | **Fixed** | Toaster bundle removed, font weights trimmed, LCP images marked `priority` (never lazy), correct `sizes`. The 320 KB logo was replaced by a 2.6 KB WebP. | `app/layout.tsx`, `Header.tsx` |
| IMG-01 | **Partially fixed** | Irrelevant images were swapped and alt text describes the actual photo. Hero reuse remains: replacing it needs real photos, and paid generation was out of scope. | `data/blog.ts` |
| IMG-02 | **Fixed** | 0 Unsplash hotlinks (was 188) and 0 Unsplash `og:image` (was 79). The images are self-hosted under the Unsplash licence, and the remote image host is no longer allowed. | `public/images/site/*`, `data/site-images.ts` |
| IMG-03 | **Fixed** | Branded 1200×630 OG image. Icons at 180, 192 and 512 px, with manifest sizes matching. | `public/og`, `public/icons`, `app/manifest.ts` |
| ONP-01 | **Fixed** | 0 titles over 65 characters (was 30 over 60). 10 titles are 61–65 characters, which is within the display width. | `data/blog.ts`, routes |
| ONP-02 | **Fixed** | 37 new meta descriptions. 0 over 165 characters (was 58 over 160). 24 are 161–165 characters. | `data/blog.ts` |
| ONP-03 | **Fixed** | Articles output `og:type=article` with published/modified time, section and tags. | `app/blog/[slug]/page.tsx`, `lib/seo.ts` |
| ONP-04 | **Fixed** | Keywords meta removed from all 310 pages. | `lib/seo.ts` |
| A11Y-01 | **Fixed** | Added the `primary-strong` text colour (AA), fixed the WhatsApp bar contrast, made the heading order valid (0 jumps), and made the FAQ keyboard-accessible. Lighthouse accessibility is 100 on all 5 templates. | `styles/globals.css` + components |
| AEO-01 | **Fixed** | Answer-first summaries on all service, area and core pages. Pricing is explained by factors, with no invented prices. | data + templates |
| AEO-02 | **Fixed** | One consistent entity, all content server-rendered, and a data-generated `/llms.txt`. No speculative schema. | `app/llms.txt/route.ts` |

**System work (outside the 32 IDs)**

- `prebuild` SEO check: `npm run seo:check`, 0 errors and 0 warnings.
- Regression crawler (`npm run seo:crawl`) and Lighthouse runner (`npm run seo:lighthouse`).
- IndexNow: the key route is served only when `INDEXNOW_KEY` is set, and the daily cron pings it for newly published posts.
- BreadcrumbList on every page, and ItemList on the hub pages.
- Docs updated under `docs/seo/` and `.agents/memory/`.

## 3. Before/after metrics

| Metric (local production build) | Before | After |
|---|---|---|
| Sitemap URLs (200) | 310 | 332 (all 310 kept, plus 22 listing URLs) |
| Broken internal links | 7 | 0 |
| `/blog` HTML | 3,135,221 B | 253,212 B (−91.9%) |
| Pages with ≤2 inbound internal links | 107 | 8 |
| Median inbound links (blog / areas) | 3 / 4 | 6 / 14 |
| Unsplash images / Unsplash og:image | 188 / 79 | 0 / 0 |
| Keywords meta pages | 310 | 0 |
| Titles >60 / descriptions >160 | 30 / 58 | 13 (≤65) / 24 (≤165) |
| LocalBusiness entities | 51 | 0 (one HomeAndConstructionBusiness `@id`) |
| Pages with heading-level jumps | 310 | 0 |
| JSON-LD parse errors / non-self canonicals / pages without exactly 1 H1 | 0 / 0 / 0 | 0 / 0 / 0 |

**Lighthouse 12, mobile.** Median of 3 runs, same 5 URLs, same machine. Lab data only.

| Template | Perf | LCP | TBT | CLS | Weight | A11y | SEO |
|---|---|---|---|---|---|---|---|
| Home | 66 → **84** | 7.3 → 3.4 s | 425 → 339 ms | 0 | → 478 KiB | 95 → 100 | 100 |
| Blog index | 42 → **83** | 7.1 → 3.6 s | 1,326 → 319 ms | 0 | 2,102 → 934 KiB | 94 → 100 | 100 |
| Blog article | 65 → **86** | 7.7 → 3.4 s | 428 → 273 ms | 0 | → 487 KiB | 95 → 100 | 100 |
| Area | 65 → **85** | 6.9 → 3.3 s | 514 → 320 ms | 0 | → 503 KiB | 95 → 100 | 100 |
| Service | 72 → **85** | 6.2 → 3.4 s | 278 → 314 ms | 0 | → 485 KiB | 95 → 100 | 100 |

- The target of 90+ and LCP ≤2.5 s was **not reached** in the lab.
- The LCP element is now the hero text paragraph, and its timing is dominated by local TTFB and render delay under 4× CPU throttling. Lighthouse also flags this machine's CPU as slower than its calibration.
- The service template's TBT went up slightly (278 → 314 ms) because the page now has far more content.
- Real-user Core Web Vitals must be checked in CrUX/Search Console after deployment.

## 4. Validation evidence

**Build checks.** `tsc --noEmit` passes, `eslint .` passes, and `next build` passes with 340 static pages. `seo-check` reports 0 errors.

**Crawl.** 339 URLs were crawled with images.
- 335 returned 200.
- `/areas/jvc` returned 301 to `/areas/jumeirah-village-circle`, so the legacy redirects still work.
- `/blog/page/99` and `/blog/category/nope` returned 404 as expected.
- `/blog/page/1` returned 308 to `/blog`.
- 187 unique images returned 200, with 0 failures.

**Routes and headers.**
- The unauthenticated call to `/api/revalidate` returned 401; the cron route is protected.
- `/indexnow-key.txt` returns 404 while no key is set.
- `robots.txt` and the security headers were verified with curl.

**Scheduled publishing.**
- `isPublished` filtering is unchanged. Listings, search index, sitemap and llms.txt all use the published-only helpers.
- 244 of 244 posts are currently published, so there was no future post to test against.

**Contact flows.** Homepage links resolve to `tel:0551547371` and to `wa.me/971551547371` (plain and with pre-filled text). Article share links are excluded from lead tracking.

**Layouts.**
- Lighthouse checked mobile layout (CLS 0, accessibility 100).
- Playwright visual regression at desktop (1440), tablet (768) and mobile (390) on 7 templates: no horizontal overflow and no console errors. Details in `SEO-PRE-DEPLOYMENT-REPORT.md`.

**Raw data** is in the scratchpad: `crawl-before.json`, `crawl-after.json`, `compare.txt`, `lh-before/`, `lh-after/`.

## 5. External dependencies and owner information needed

See `docs/seo/OWNER-VERIFICATION-REQUIRED.md`.

- **The renewed trade licence before 24 Dec 2026.** The current one expires in 17 days; after that the credentials hide themselves. (The operating relationship was confirmed by the owner on 2026-12-07.)
- Insurance, certifications, any Dubai Municipality permit, and real diversion data.
- The licence-registered office address.
- A decision on the brand/logo mismatch ("DUBAI JUNK REMOVAL" logo vs "EcoHaul Dubai").
- Real job photos.
- GA4 or GTM ID, GSC and Bing verification tokens, and an IndexNow key.
- Vercel apex redirect.

## 6. Deployment checklist

1. Review the diff. 76 changed or new paths (as of 2026-12-07, including the licence work and reports); none outside the SEO scope except formatting.
2. Commit, then deploy to a **preview** environment.
3. Check desktop and mobile layouts on the preview.
4. Set the env variables in Vercel: `NEXT_PUBLIC_GA_MEASUREMENT_ID` or `NEXT_PUBLIC_GTM_ID`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `INDEXNOW_KEY`. `CRON_SECRET` must already exist.
5. Promote to production.
6. In Vercel Domains, make `http://getjunkremovalsdubai.com` redirect directly to `https://www.` (TECH-04).
7. Open the site with DevTools and check the console for **CSP report-only violations**. Once it is clean for about a week, rename the header to `Content-Security-Policy` in `next.config.ts`.

## 7. Post-deployment checklist

- **Search Console**
  - Resubmit `sitemap.xml`.
  - Use URL Inspection on `/`, `/blog`, one service, one area and one article; the "View crawled page" screenshot should show styled pages.
  - Run the Rich Results Test on an article and a service page.
- **Monitoring.** Watch Coverage for the 22 new listing URLs. After 8–12 weeks, use GSC query data to decide on the consolidation candidates in `docs/seo/CANNIBALIZATION.md`.
- **Analytics.** Check that `generate_lead` events appear in GA4 DebugView after a test tap on call or WhatsApp.
- **Content and performance**
  - Run the Rich Results Test on `/about` to confirm the `legalName` and `identifier` are read.
  - When the renewed licence arrives, update `licenceIssueDate` in `data/business.ts` and `expiryDate` in `data/business-internal.ts` from the document, then rebuild.
  - Check CrUX/PSI field data once traffic is sufficient, then continue LCP work if p75 LCP is above 2.5 s.
- **Future work** (`docs/seo/CONTENT-AND-PUBLISHING-STANDARDS.md`): Arabic localisation, industrial-area pages and case studies, each only once there is real content behind them.

## 8. Commercial licence integration

**Source:** Dubai trade licence details supplied by the owner on 2026-12-07.

**What was added**

- **Centralised config**
  - Public facts are in `data/business.ts` → `legalEntity`: legal name, LLC form, licence 822242, DET, issue date 2018-12-25.
  - Internal facts are in `data/business-internal.ts`: expiry 2026-12-24, CR number, DCCI number. Only `lib/licence.ts` reads this file.
  - The old "EcoHaul Dubai LLC" legal name was already gone and is now a banned phrase.
  - The unverified Business Bay address is no longer displayed (Contact and footer) and is not in schema. It stays in the config only.
  - The GBP/review hooks (`TrustSignals`, `googleBusinessProfileUrl`, `hasMap`) were removed, per the instruction not to integrate GBP or reviews.
- **Display** (`components/sections/BusinessCredentials.tsx`, a server component that adds no client JS)
  - **Footer, site-wide:** "Muhammad Sharif Ramzan Transport L.L.C · Dubai Trade Licence No. 822242 · Licensed by Dubai Department of Economy and Tourism".
  - **About:** "Business credentials" section showing legal name, licence number, authority and issue date (25 December 2018). The issue date is shown as the licence issue date, not a founding date.
  - **Contact:** compact "Registered business" block showing legal name and licence number. Phone and WhatsApp are unchanged.
  - Nothing was added to service or area pages beyond the footer.
- **Schema.** The existing `HomeAndConstructionBusiness` with `@id /#organization` (a LocalBusiness subtype) now carries `legalName` and an `identifier` PropertyValue ("Dubai Trade Licence Number" = 822242). The brand `name` stays "EcoHaul Dubai". No new entities were created, and there is no address, geo or postal code.
- **Gating**
  - Licence details are published only when `operatingRelationshipConfirmed` is `true` **and** today (Asia/Dubai) is on or before 2026-12-24.
  - All pages now regenerate daily (`revalidate = 86400` in the root layout), and the daily cron at 00:05 Asia/Dubai now marks every page stale (`revalidatePath("/", "layout")`). The credentials therefore disappear on each page's first request after 00:05 on 25 Dec 2026 (Dubai time).
  - Boundary tested with `npm run test:licence`: shown until 24 Dec 23:59:59 Dubai, hidden from 25 Dec 00:00:00 Dubai (including 25 Dec 00:00–03:59 Dubai, when it is still 24 Dec in UTC). Same result with the machine set to UTC and New York. A build with a simulated past expiry date rendered no credentials on any page, in schema or in `llms.txt`.
  - The expiry is never extended automatically. `seo-check` warns from 30 days before expiry; it currently warns "expires in 17 days".
- **Safeguards in `seo-check`**
  - The build fails if a component or route imports the internal file.
  - The build fails if the CR or DCCI number appears in site copy.
  - New banned claims: Dubai Municipality licensing or collaboration, 10,000+ tons, "EcoHaul Dubai LLC", and the office address.

**Current state: LIVE (in the working tree).** The owner confirmed on 2026-12-07 that EcoHaul Dubai is operated by Muhammad Sharif Ramzan Transport L.L.C, so `operatingRelationshipConfirmed` is now `true`. Validation below covers both states. The final pre-deployment run against this state is in `SEO-PRE-DEPLOYMENT-REPORT.md`.

### Commercial Licence Integration — SEO Regression Validation

**Method**

- **Baseline:** crawl of the build just before this change (`crawl-pre-licence.json`, 332 URLs).
- **After:** crawls of two builds:
  - (A) flag **on**, the state that will go live once confirmed;
  - (B) flag **off**, the state as delivered.
- Each crawl compared per URL. Lighthouse: 5 templates × 3 runs on build A, compared with the earlier runs of the baseline build.

| Check (332 URLs) | A: licence shown | B: gated (delivered) |
|---|---|---|
| URLs / HTTP status changes | 332 / 0 | 332 / 0 |
| Title, meta description, H1 changes | 0 / 0 / 0 | 0 / 0 / 0 |
| Canonical, robots, sitemap membership, og:type, og:image changes | 0 each | 0 each |
| New URLs, redirects, noindex | none | none |
| Internal link sets changed | 0 pages | 0 pages |
| JSON-LD type sets changed | 3 (`/`, `/about`, `/contact`: + PropertyValue) — intended | 0 |
| JSON-LD errors | 0 | 0 |
| Heading outline changed | 2 (`/about`, `/contact`: new H2s) — intended, 0 heading jumps | 0 |
| HTML size change per page | +285 B median (footer line), max +4.6 KB (About) | −201 B median (address removed) |
| Broken internal links | 0 | 0 |
| tel: / WhatsApp links on Contact | unchanged | 6 × `tel:0551547371`, 5 × `wa.me/971551547371` |
| CR/DCCI numbers or expiry date in client JS (`.next/static`) | none | none |

**Lighthouse, mobile** (median of 3, lab). Baseline → with licence (build A):

| Template | Perf | LCP | TBT | CLS | Weight | A11y / SEO |
|---|---|---|---|---|---|---|
| Home | 84 → 85 | 3.4 → 3.3 s | 339 → 319 ms | 0 → 0 | 478 → 478 KiB | 100 / 100 |
| Blog index | 83 → 80 | 3.6 → 3.7 s | 319 → 419 ms | 0 → 0 | 934 → 935 KiB | 100 / 100 |
| Blog article | 86 → 85 | 3.4 → 3.4 s | 273 → 314 ms | 0 → 0 | 487 → 487 KiB | 100 / 100 |
| Area | 85 → 85 | 3.3 → 3.4 s | 320 → 282 ms | 0 → 0 | 503 → 503 KiB | 100 / 100 |
| Service | 85 → 84 | 3.4 → 3.4 s | 314 → 335 ms | 0 → 0 | 485 → 485 KiB | 100 / 100 |

The only change on the blog index is a 285-byte footer line: weight +1 KiB, the same DOM size and no added scripts. The TBT difference there is within the run-to-run variation seen across the other templates, which moved in both directions. Layout stability (CLS 0) and mobile accessibility (100) are unchanged. Desktop was not visually reviewed in a browser.

**Conclusion.** No unintended changes to URLs, status codes, titles, descriptions, H1s, canonicals, indexing directives, sitemap entries, internal links or conversion links were found. This is lab and crawl evidence only. Ranking and traffic effects can only be judged from Search Console data after deployment.

**Remaining verification**

- ~~Confirm the operating relationship~~: confirmed by the owner on 2026-12-07; flag enabled.
- Supply the renewed licence. The current one expires on **24 Dec 2026**, 17 days from this report.
- Supply the licence-registered address if it should be shown.
- The licence does **not** substantiate ISO 14001, Dubai Municipality licensing or collaboration, insurance cover, diversion rates, tonnage or the 30-minute arrival claim. These stay removed.
