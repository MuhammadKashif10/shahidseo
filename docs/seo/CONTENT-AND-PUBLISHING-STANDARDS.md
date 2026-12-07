# Content and publishing standards (post-remediation)

Applies to every new article, service or area change. Enforced in part by `npm run seo:check` (runs before every build).

## Article checklist
- `slug` unique, lowercase, ends in `-dubai` / `-in-dubai`; never change a published slug.
- `seoTitle` ≤ 60 characters when the title is longer; brand suffix is added automatically only if it fits.
- `metaDescription` 120–160 characters when the excerpt is longer than 160.
- Before writing, check `data/blog-clusters.ts` and `.agents/memory/keywords.md`: if the intent overlaps an existing post, either choose a distinct angle (and add it to the cluster) or update the existing post instead.
- Internal links as Markdown `[anchor](/path)`; only to existing routes (the build fails otherwise). Link to the pillar of the cluster and to one service.
- `relatedServices` / `relatedAreas` must be existing slugs.
- Images: local files only (`/images/blog/…` or `/images/site/…`, 1200×800 WebP). Alt text describes what is in the photo. Stock photos are never described as our crew or our job.
- `updatedAt` only for a genuine content change (it drives sitemap lastmod and dateModified).
- No unverified business claims (see `docs/seo/OWNER-VERIFICATION-REQUIRED.md`). Regulations and fees are phrased as "check with…" unless sourced.
- Author: "EcoHaul Dubai Team" maps to the Organization in schema. A named person must be real.

## Publishing
- Future `publishedAt` dates stay hidden until that date (Asia/Dubai); the 20:05 UTC cron revalidates `/`, `/blog/*`, the sitemap and pings IndexNow (when `INDEXNOW_KEY` is set).
- After a deploy: `npm run build && npm start -- -p 3100`, then `npm run seo:crawl` (0 errors expected) and optionally `npm run seo:lighthouse`.

## Future work (not implemented on purpose)
- **Arabic localisation**: only with professionally translated pages per URL plus hreflang; not machine-translated copies.
- **Industrial-area pages (Al Quoz, Jebel Ali industrial)**: only once real commercial jobs and access details exist to describe; previous links to these non-existent pages were removed.
- **Case studies**: need real jobs with customer permission, real photos and dates. No stock-photo case studies.
- Replace illustrative stock images with genuine job photos as they become available (`data/site-images.ts`).

## Business facts (single source: `data/business.ts`)
**Approved and public:**
- Brand: **EcoHaul Dubai** (primary in every title, H1, logo and schema `name`)
- Phone and WhatsApp: 055 154 7371
- Service area: all of Dubai
- Hours: "24/7 across Dubai" (still to be confirmed)

**Registered identity (operating relationship confirmed by the owner on 2026-12-07; shown only while the licence is current, see `lib/licence.ts`):**
- Muhammad Sharif Ramzan Transport L.L.C, a Limited Liability Company
- Dubai Trade Licence No. 822242, issued by the Dubai Department of Economy and Tourism (DET) on 25 December 2018
- Where it appears: footer (site-wide), About (full "Business credentials" section with issue date) and Contact (compact block). It does not appear on service or area pages, in titles, meta descriptions or H1s, or in article bodies.

**Internal only, never published:**
- Licence expiry (24 Dec 2026), commercial registration number and DCCI membership number. These live in `data/business-internal.ts`, which only `lib/licence.ts` reads; the build fails if a component imports it or if a number appears in site copy.
- Never publish the licence image, QR codes or personal ID details.

**Approved licensing wording:**
- "Dubai Trade Licence No. 822242"
- "Licensed by Dubai Department of Economy and Tourism"
- "Licence issued 25 December 2018"

**Prohibited unless separately evidenced** (the build fails on most of these):
- ISO 14001
- Dubai Municipality licensing, approval or collaboration
- Insured or AED 10M cover
- 95% or 98% landfill diversion
- 10,000+ tonnes diverted
- "Founded/since 2018" as a brand claim
- 30-minute arrival
- Live tracking
- Staff counts, ratings or rankings
- The Business Bay office address
- "EcoHaul Dubai LLC"

Articles may explain licensing in general terms ("a licensed company should provide…") but must not state the company holds a permit it has not evidenced.

## Structured-data requirements
- One business entity, `HomeAndConstructionBusiness` (a LocalBusiness subtype), with `@id` `https://www.getjunkremovalsdubai.com/#organization`. It is emitted in full on `/`, `/about` and `/contact`; every other page references it by `@id`.
- `name` is "EcoHaul Dubai". `legalName` and `identifier` (PropertyValue, propertyID "Dubai Trade Licence Number", value 822242) are emitted only under the same condition as the visible credentials.
- No street address, geo coordinates or postal code until an address is verified. Service and area pages use `Service` with `provider` set to this entity, never a separate LocalBusiness.
