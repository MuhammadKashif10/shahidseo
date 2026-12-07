# Pre-Deployment Report — 01_JUNKREMOVALSDUBAI (getjunkremovalsdubai.com)

**Date:** 2026-12-07 · **Scope:** the SEO remediation (`SEO-FIX-REPORT.md` §1–7) plus the commercial-licence integration (§8), with the operating relationship confirmed by the owner.
**Environment:** local production build (`npm run build` + `next start`), Next.js 16.2.7, Playwright (Chromium), Lighthouse 12. Nothing has been committed, pushed or deployed.

## Verdict: READY FOR PREVIEW DEPLOYMENT, then production

No code blockers remain. Every check below passed on the final build.

Production should go ahead after the preview checks in §9.

Two time-sensitive owner items do not block deployment:

- **Licence renewal.** The licence expires on **24 Dec 2026**, 17 days from today. If renewed details are not entered by then, the credentials hide themselves automatically. That is safe, but the trust signal would be lost.
- **`CRON_SECRET`** must be set in Vercel, as before, for the daily 00:05 Dubai refresh to run.

## 1. Build and static checks (final working tree)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` (eslint) | Pass, 0 problems |
| `npm run seo:check` (also runs as `prebuild`) | 0 errors. 1 intended warning: "Trade licence expires in 17 day(s)". |
| `npm run test:licence` | 6 of 6 boundary cases pass (see §4) |
| `npm run build` | Pass, 340 static pages |
| Internal licence values (CR 1382735, DCCI 313747, expiry date) in client JS (`.next/static`) | 0 files |

The build also prints a Node `DEP0205` deprecation warning about `module.register()`. It comes from Next.js internals, not project code; the project's own hook uses `registerHooks`.

## 2. Final SEO crawl and regression comparison

Three sets were compared:
- the **pre-licence build**, crawled immediately before the licence work;
- the **final build**;
- the **original baseline**, commit `193de23`.

| Check | Result |
|---|---|
| URLs in sitemap / crawled / HTTP 200 | 332 / 332 / 332 |
| Published URLs from the original baseline still returning 200 | 310 of 310 |
| Old link targets | The 5 extra baseline entries were 404 in the baseline too (old broken-link targets). |
| Title, meta description, H1 changes vs pre-licence | 0 / 0 / 0 |
| Canonical, robots and indexing, sitemap membership, og:type, og:image changes | 0 each |
| New URLs, redirects or noindex | None |
| Sitemap `<lastmod>` entries | 332 of 332 |
| Broken internal links | 0 |
| Internal link targets changed | 0 pages |
| JSON-LD parse errors | 0 |
| JSON-LD type changes | **3** pages (`/`, `/about`, `/contact`) gained `PropertyValue`, the licence identifier. **244** articles now reference the business as `HomeAndConstructionBusiness` instead of `Organization`, so the shared `@id` has one consistent type. 7 of those keep a separate `Organization` for an external author byline. |
| Heading outline changes | 2: `/about` gained the "Business credentials" H2 and `/contact` gained the "Registered business" H2. There are no level jumps. |
| HTML size per page | +301 B min, +361 B median (footer line), +4.7 KB max (About) |
| Legacy redirect `/areas/jvc` | 301 to `/areas/jumeirah-village-circle` |
| `/blog/page/1` | 308 to `/blog` |
| `/api/revalidate` without secret | 401 |
| `/indexnow-key.txt` with no key set | 404 |
| `robots.txt` | `Allow: /`, `Disallow: /api/`, sitemap line |
| Security headers | nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy and CSP Report-Only present; no `X-Powered-By` |

## 3. Commercial licence display and structured data

| Location | Verified content |
|---|---|
| Footer (every page) | "Muhammad Sharif Ramzan Transport L.L.C · Dubai Trade Licence No. 822242 · Licensed by Dubai Department of Economy and Tourism". 12 px muted text, same style as the copyright line, 16 px side margins at every viewport. |
| About | "Business credentials" section: registered company name, trade licence number, licensing authority "Dubai Department of Economy and Tourism (DET)", licence issue date "25 December 2018". No founding date, no licensed activities. |
| Contact | "Registered business" block in the existing details card, showing legal name and licence number. Phone and WhatsApp blocks are unchanged. |
| Service and area pages | Footer line only. No extra credential sections. |
| Titles, meta descriptions, H1s | Unchanged; the legal name appears in none of them. |
| Schema on `/`, `/about`, `/contact` | One `HomeAndConstructionBusiness` with `@id https://www.getjunkremovalsdubai.com/#organization`.<br>• `name` "EcoHaul Dubai"<br>• `legalName` "Muhammad Sharif Ramzan Transport L.L.C"<br>• `identifier`: PropertyValue, `propertyID` "Dubai Trade Licence Number", `value` "822242"<br>• `address` is locality, region and country only, with no street, postal code or geo |
| Schema on other pages | Service, area and article pages reference the same `@id`. There are no other business entities. |
| `llms.txt` | Unchanged: no licence data, no address |

**Office address removed consistently.**
- "The Opus by Omniyat, Level 12" no longer appears in any page, metadata, schema or `llms.txt`.
- It remains only in `data/business.ts`, with `verified: false`. The build fails if it reappears in site copy.
- The Contact card now says "Service area: All of Dubai".
- Remaining "Business Bay" mentions are the Business Bay area page and FAQs about clearing customers' offices. They are correct and unrelated.

**No Google Business Profile, Maps or reviews.** A search of `app/`, `components/`, `lib/`, `data/` and `next.config.ts` found:
- no Maps URLs or embeds;
- no `hasMap`, `aggregateRating` or `Review` schema;
- no GBP fields.

The earlier optional GBP and review hooks (`TrustSignals`, `googleBusinessProfileUrl`) were removed.

**Unsupported claims.** None were found in site copy:
- ISO 14001
- Dubai Municipality licensing or collaboration
- AED 10M insurance
- 95% or 98% diversion
- 10,000+ tons
- 30-minute arrival
- "EcoHaul Dubai LLC"
- the office address
- "licensed and insured" or "we are fully licensed"

`seo-check` enforces this on every build.

## 4. Licence expiry handling (Asia/Dubai)

**Rule.** The credentials show while the Dubai calendar date is on or before `2026-12-24`, read from `data/business-internal.ts`. The expiry is never extended automatically.

**Unit boundary test.** `npm run test:licence` runs against the real `lib/licence.ts`:

| Instant | Expected | Result |
|---|---|---|
| 2026-12-07 12:00 Dubai | shown | PASS |
| 2026-12-24 00:00:00 Dubai | shown | PASS |
| 2026-12-24 23:59:59 Dubai | shown | PASS |
| **2026-12-25 00:00:00 Dubai** (= 24 Dec 20:00 UTC) | hidden | PASS |
| 2026-12-25 03:59:59 Dubai (= 24 Dec 23:59:59 UTC, still the expiry day in UTC) | hidden | PASS |
| One year later | hidden | PASS |

The same 6 of 6 passes with the machine time zone set to Asia/Karachi (local), UTC or America/New_York, because the result does not depend on the server's time zone.

**Rendered test.** A production build with a simulated past expiry date (2026-12-06) showed no credentials on any of these:
- the footer on `/` and on `/services/junk-removal-dubai`;
- `/about` and `/contact`;
- `legalName` and `identifier` in the schema;
- `llms.txt`.

The real date was restored before the final build.

**Timing in production.**
- The daily cron (`vercel.json`, 20:05 UTC = 00:05 Dubai) now calls `revalidatePath("/", "layout")`, which marks every page stale.
- Each page is rebuilt on its first request after 00:05 Dubai on 25 Dec, so the credentials disappear within minutes of the licence lapsing.
- The 24 h time-based ISR is a backstop if the cron fails.
- `seo-check` warns at every build from 30 days before expiry.

## 5. Daily regeneration: caching, performance and scheduled publishing

**Caching.**
- All 336 page routes are prerendered with `revalidate: 86400`. The 4 non-revalidating entries are static metadata files.
- No route became dynamic.
- Responses carry `Cache-Control: s-maxage=86400, stale-while-revalidate`, so visitors always get a cached page. Regeneration happens in the background.

**Cost.**
- Before, the blog already revalidated daily. Services, areas and static pages were previously build-time only.
- Now each page regenerates **at most once a day, and only if visited**. For a 336-page site this is a negligible number of ISR writes.
- The cron's site-wide `revalidatePath` marks pages stale. It does not rebuild them all at once.

**Scheduled publishing.**
- Not changed: `isPublished` and `todayInDubai` filtering in `lib/publish.ts` and the blog route `revalidate = 86400` are untouched.
- The cron previously refreshed `/` and the `/blog` layout. It now refreshes the root layout, which includes both, so posts scheduled for a new Dubai day still go live at 00:05.
- IndexNow pings for today's posts are unchanged.
- Today 244 of 244 posts are published and 0 are scheduled, so no future post was available to test end-to-end.

**Performance.** Lighthouse, mobile, median of 3, lab:

| Template | Perf | LCP | TBT | CLS | Weight | DOM | A11y / SEO |
|---|---|---|---|---|---|---|---|
| Home | 81 | 3.4 s | 411 ms | 0 | 478 KiB | 596 | 100 / 100 |
| Blog index | 83 | 3.5 s | 338 ms | 0 | 935 KiB | 746 | 100 / 100 |
| Blog article | 87 | 3.4 s | 269 ms | 0 | 487 KiB | 480 | 100 / 100 |
| Area | 90 | 3.3 s | 189 ms | 0 | 503 KiB | 333 | 100 / 100 |
| Service | 90 | 3.3 s | 178 ms | 0 | 485 KiB | 431 | 100 / 100 |

**Compared with the pre-licence build** (84 / 83 / 86 / 85 / 85):
- Page weight changed by at most +1 KiB and DOM size by at most +2 nodes.
- No client JavaScript was added; all new components are server components.
- Score differences of a few points, both up and down, are run-to-run variation on this machine. Home TBT is up about 70 ms while area and service TBT are down about 130 ms on unchanged code paths.

**LCP.**
- Lab LCP is still 3.3–3.5 s, above the 2.5 s target.
- The trace shows the hero text painting at about 0.33 s on the observed, unthrottled run. The 3.3 s figure comes from Lighthouse's simulated 4× CPU and slow-4G model, not from a blocking resource that code can remove.
- Field LCP must be read from CrUX or Search Console after launch.

## 6. Visual regression (Playwright)

**Method.**
- Full-page screenshots of 7 templates at 3 viewports: desktop 1440×900, tablet 768×1024, mobile 390×844. The templates are home, about, contact, service, area, blog index and article.
- "Before" is the pre-licence build. "After" is the final build.
- Each pair was pixel-diffed (Pillow) with a noise threshold of 24/255.

**Results.**
- **Overflow:** 0 elements beyond the viewport width on all 21 captures.
- **Console errors:** none. The only warnings were "preloaded image not used", caused by resizing the viewport within one browser session.
- **Pages with only a footer change** (home, service, area, blog, article): the first real pixel change is at the footer's company links, because "Guides guides" was corrected to "Practical guides" (§7). Below that, only the added licence line differs.
  - Height grew by +27/28 px on desktop, +47 px on tablet and +66/67 px on mobile, which is exactly the wrapped licence line.
  - Nothing above the footer changed.
  - One desktop article capture also differed at an in-article image. That image had not finished lazy-loading in the "before" capture; it is a capture-timing artifact, not a layout change.
- **About:** the change starts at the new "Business credentials" section, which uses the site's existing card styling. It adds +468 px on desktop and +783 px on mobile, where the cards stack in 1 column.
- **Contact:** the change starts at the details card. "Office" became "Service area: All of Dubai", and the "Registered business" block was added. The phone and WhatsApp cards and the photo are unchanged.
- **Mobile sticky bar:** with the page scrolled to the bottom, the footer licence line ends 43 px above the fixed Call/WhatsApp bar, so there is no overlap.
- **Conversion links on Contact:** 6 × `tel:0551547371` and 5 × `wa.me/971551547371`, unchanged.

Screenshots and diffs are in `C:\Users\mkash\AppData\Local\Temp\claude\s\234900383630\scratchpad\vr\` (`before\`, `after\`, `diff.txt`).

## 7. Changes made in this final pass

| Change | Why | Files |
|---|---|---|
| `operatingRelationshipConfirmed: true` | Owner confirmed the operating relationship | `data/business.ts` |
| Cron now revalidates the root layout | Credentials hide at the start of 25 Dec Dubai time, not up to a day later. Still covers blog publishing. | `app/api/revalidate/route.ts` |
| Expiry boundary test plus `npm run test:licence` | Required verification of the UAE-time boundary | `scripts/licence-expiry-test.ts`, `package.json` |
| Article author/publisher typed `HomeAndConstructionBusiness` | One `@id`, one type (SD-02 consistency) | `lib/schema.ts` |
| Footer bottom row gets `px-4` | The licence line ran edge to edge on mobile | `components/layout/Footer.tsx` |
| Footer link "Guides guides" → "Practical guides" | Label bug from the earlier footer rebuild; link target unchanged | `components/layout/Footer.tsx` |
| Docs updated | Confirmed state, test command, renewal steps | `SEO-FIX-REPORT.md`, `docs/seo/OWNER-VERIFICATION-REQUIRED.md`, `docs/seo/CONTENT-AND-PUBLISHING-STANDARDS.md` |

No content was rewritten. Titles, descriptions, H1s, URLs and keyword targeting were not touched.

## 8. Remaining items from the original remediation (not code-actionable)

| ID | Status | Needed |
|---|---|---|
| TECH-04 | External dependency | Vercel → Domains: redirect apex HTTP straight to `https://www.` |
| TECH-05 | Code done | Env IDs: GA4 or GTM, Google and Bing verification, IndexNow key |
| PERF-02 | Partially fixed | Field data after launch. The lab gap is simulation-driven (§5). |
| IMG-01 | Partially fixed | Real job photos |
| LOC-02 / EEAT-01 | Partially fixed | Licence-registered address, logo/brand decision, renewed licence, any further evidenced credentials |

## 9. Deployment steps

1. Review and commit the working tree: 76 changed or new paths, including the remediation and both reports. `SEO-AUDIT-REPORT.md` is unchanged.
2. Confirm `CRON_SECRET` exists in Vercel. Add the env IDs if available.
3. Deploy to **preview**. Check the footer, About and Contact pages on a real phone, then run the Rich Results Test on `/about` and one article.
4. Promote to production. Fix the apex redirect in Vercel Domains.
5. After launch:
   - Resubmit the sitemap in Search Console and URL-inspect `/`, `/about` and `/contact`.
   - Watch the CSP report-only console messages before enforcing the CSP.
   - Compare GSC impressions and clicks for 4–8 weeks before drawing any ranking conclusions.
6. **Before 24 Dec 2026:** enter the renewed licence dates from the new document and rebuild. Otherwise the credentials hide themselves on 25 Dec.
