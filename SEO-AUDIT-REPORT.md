# SEO Audit Report: getjunkremovalsdubai.com (EcoHaul Dubai)

| | |
|---|---|
| **Project** | `01_JUNKREMOVALSDUBAI` (repo `ecohaul-dubai-next`, local path `D:\Projects\Dubai\shahidseo`) |
| **Live site** | https://www.getjunkremovalsdubai.com |
| **Audit date** | 2026-12-07 |
| **Commit audited** | `193de23` (main, clean working tree) |
| **Stack** | Next.js 16.2.7 (App Router, Turbopack build), React 19, Tailwind 4, hosted on Vercel |
| **Business type** | Local service-area business (junk removal, Dubai) with a blog (244 published articles) |
| **Scope** | Codebase plus a full crawl of all 310 sitemap URLs on the live site |
| **Changes made** | None. No application code, content or deployment was touched. This file is the only addition to the repo. |

---

## 1. Executive summary

**Overall SEO health score: 62 / 100** (weighted: Technical 22%, Content 23%, On-page 20%, Schema 10%, Performance 10%, AI readiness 10%, Images 5%).

The site has a strong technical base. All 310 sitemap URLs return 200. Every page has a self-referencing canonical, exactly one H1, a unique title and a unique description. JSON-LD is valid on every page, HTTPS and HSTS are in place, and the blog is large and mostly well-researched. The problems fall into five groups:

1. **One critical crawl block.** `robots.txt` disallows `/_next/`. Because Google applies the most specific rule, this blocks Googlebot from every CSS and JS chunk and from the `/_next/image` endpoint that serves **2,049 of the 2,237 images (92%)** on the site. Google Images cannot index those images, and Google renders the pages without their CSS and JS.
2. **Structured data that does not match the page.** FAQ answers exist in `FAQPage` schema on 60 pages, but the accordion leaves every answer except the first out of the HTML. Area pages also declare 49 separate `LocalBusiness` entities that all use the same Business Bay street address and a placeholder postcode of `00000`.
3. **Thin, templated money pages.** The 10 service pages carry about 390 words of main content each. The 49 area pages carry about 360, share 56% of their text with each other on average, and 35 of them use the same three FAQs.
4. **Trust claims with no visible proof.** The site claims ISO 14001 (called "Certified" on one page and "Compliant" on another), Dubai Municipality licensing, AED 10M insurance cover, a 95% *and* a 98% landfill diversion rate, and "arrive within 30 minutes". There are no reviews, no named people and no `sameAs` profiles.
5. **Performance and link structure.** The `/blog` index ships 3.1 MB of HTML with 6,792 DOM nodes (Lighthouse mobile performance 48). There are 7 broken internal links, and service pages never link to their supporting guides.

### Issues by severity

| Severity | Count |
|---|---|
| 🔴 Critical | 1 |
| 🟠 High | 8 |
| 🟡 Medium | 11 |
| 🔵 Low | 12 |
| **Total** | **32** |

**Verification status:** 25 issues are **Verified** (checked directly in the code and/or on the live site). 5 are **Verified, impact needs external data** (the defect is confirmed, but its ranking effect needs Google Search Console, CrUX, GBP or SERP data): KW-01, KW-02, LOC-01, LOC-02 and PERF-02. 2 are **Needs external verification** (facts only the business can confirm or configure): EEAT-01 and TECH-05.

### Top 5 priorities
1. **TECH-01**: Remove `Disallow: /_next/` from `robots.txt`.
2. **SD-01**: Render every FAQ answer in the HTML so it matches the `FAQPage` schema.
3. **TECH-02**: Fix the 7 broken internal links.
4. **SD-02 / LOC-01**: Replace the 49 per-area `LocalBusiness` entities and add unique local content to the area pages.
5. **EEAT-01**: Substantiate or remove the certification, licensing, insurance and response-time claims.

### Top 5 quick wins (under 1 hour each)
- TECH-01: delete one line in `app/robots.ts`.
- TECH-02: correct 5 link targets in `data/blog.ts`.
- ONP-03: pass `type: "article"` and the article dates to `createMetadata` for blog posts.
- ONP-01: drop the `| EcoHaul Dubai Journal` suffix when a title is already long.
- LINK-02: rename or re-target the footer link "Sustainability Report", which points to `/about`.

---

## 2. Method, tools and limitations

### 2.1 SEO skills: research, verification and installation
I checked for installed skills before installing anything new. Reputable SEO skill sets were already present, so I verified them and installed nothing further, to avoid adding unvetted third-party code.

| Skill set | Source | Version / licence | Compatibility check | Used for |
|---|---|---|---|---|
| `claude-seo` (`seo`, `seo-audit`, `seo-technical`, `seo-schema`, `seo-content`, `seo-local`, `seo-geo`, `seo-images`, `seo-sitemap`, etc.) | AgriciDaniel/claude-seo, installed in `~/.claude/skills/` | v2.4.2, MIT | `SKILL.md` frontmatter valid. The bundled Playwright Chromium is present. Local Python 3.12 and Node 26 are compatible. | Audit workflow, category checklist, scoring weights, priority definitions |
| `searchfit-seo` plugin (seo-audit, schema-markup, internal-linking, technical-seo, etc.) | Claude plugin marketplace | Installed plugin | Loaded in session | Cross-check of the schema and internal-linking criteria |
| Lighthouse 12 | Google, via `npx lighthouse@12` (official npm package) | Apache-2.0 | Ran against the local Chrome install | Lab Core Web Vitals, accessibility, SEO checks |

The `seo-audit` workflow was followed. The specialist sub-agent checks (technical, content, schema, sitemap, performance, local, GEO, images) were run inline and in sequence instead of as separate agents, so the evidence stays in one place.

### 2.2 Data collected
- Source review of `app/`, `components/`, `lib/` and `data/` (services, areas, the 21,386-line `blog.ts`), plus `next.config.ts` and `vercel.json`.
- A live crawl of all **310 sitemap URLs** (5 concurrent requests, custom UA) recording status, headers, title, meta tags, canonical, robots, headings, word counts, JSON-LD, links and images.
- Manual probes of redirects, 404s, trailing slashes, the www/non-www and http/https variants, `llms.txt`, query parameters and the legacy area redirects.
- Lighthouse mobile lab runs on 5 templates: home, `/blog`, a blog article, an area page and a service page.
- Content-similarity analysis (5-word shingles, Jaccard similarity) across the area and service pages.

### 2.3 Checks that could not be completed
| Check | Reason | Effect |
|---|---|---|
| Google Search Console (index coverage, queries, cannibalization confirmation, manual actions) | No GSC credentials in this environment | Cannibalization and indexation findings are inferred from on-page evidence |
| CrUX / PageSpeed Insights field data | The anonymous PSI API quota was exhausted (HTTP 429). No API key available. | Performance findings are **lab-only**. Lighthouse also warned that the test machine's CPU is slower than its calibration, so lab scores are probably pessimistic. |
| GA4 / analytics | No analytics code found in the repo (see TECH-05) and no credentials | No traffic data |
| Google Business Profile, citations, reviews, NAP across the web | No GBP access or DataForSEO/Maps API | Local findings cover the on-site signals only |
| Backlink profile | No Moz, Ahrefs or Bing Webmaster credentials | Not assessed |
| Live SERP / keyword volume / AI-answer visibility | No DataForSEO or SERP API | Keyword targeting judged from page intent only |
| Verifying business claims (ISO, licence, insurance, founding year) | Requires business documents | Flagged as "Needs external verification" |
| Rich Results Test / Schema Markup Validator (Google UI) | Interactive Google tools, not automated here | JSON-LD was parsed (0 syntax errors) and checked against Google's documented requirements by hand |

---

## 3. Consolidated prioritized issue table

| ID | Issue | Severity | Status | Effort |
|---|---|---|---|---|
| TECH-01 | `robots.txt` blocks `/_next/` (all CSS/JS and 92% of images) | 🔴 Critical | Verified | 15 min |
| TECH-02 | 7 broken internal links to 5 URLs that return 404 | 🟠 High | Verified | 30 min |
| SD-01 | FAQ answers missing from the HTML but present in `FAQPage` schema (60 pages) | 🟠 High | Verified | 1–2 h |
| SD-02 | 49 misleading per-area `LocalBusiness` entities, placeholder postcode, inconsistent NAP | 🟠 High | Verified | 2–3 h |
| LOC-01 | 49 area pages are thin and templated (doorway-page risk) | 🟠 High | Verified, impact needs GSC | 2–4 h per page |
| CONT-01 | 10 core service pages are thin (about 390 words) | 🟠 High | Verified | 3–5 h per page |
| PERF-01 | `/blog` index: 3.1 MB HTML, 6,792 DOM nodes, full article bodies sent to the client | 🟠 High | Verified (lab) | 3–6 h |
| EEAT-01 | Unsubstantiated and contradictory trust claims | 🟠 High | Needs external verification | 2–4 h + documents |
| KW-01 | Homepage and `/services/junk-removal-dubai` compete for "junk removal dubai" | 🟠 High | Verified, impact needs GSC | 2–3 h |
| KW-02 | Overlapping blog clusters (cost, fridge, furniture donation, appliances, moving) | 🟡 Medium | Verified, impact needs GSC | 1–2 days |
| LINK-01 | Weak hub-and-spoke linking; 107 URLs have ≤2 internal referring pages | 🟡 Medium | Verified | 4–6 h |
| SD-03 | `BlogPosting` authors are not real people; `dateModified` is stale; image URL is relative | 🟡 Medium | Verified | 2–3 h |
| TECH-03 | Sitemap `lastmod` equals build time for all 66 non-blog URLs | 🟡 Medium | Verified | 1 h |
| TECH-05 | No analytics or Search Console verification in the code | 🟡 Medium | Needs external verification | 1 h |
| LOC-02 | Brand/domain mismatch, no `sameAs`, no GBP link, no reviews | 🟡 Medium | Verified, impact needs GBP data | 2–4 h |
| IMG-01 | Blog hero images reused (245 posts share 162 files; one hero used 12 times) | 🟡 Medium | Verified | Ongoing |
| IMG-02 | Stock Unsplash imagery hot-linked on money pages and as og:image (79 pages) | 🟡 Medium | Verified | 1–2 days (photography) |
| PERF-02 | Template pages' mobile lab LCP is 4.3–4.5 s, TBT 250–790 ms | 🟡 Medium | Verified (lab), field data needed | 3–5 h |
| ONP-01 | 30 titles over 60 characters (blog titles up to 91) | 🟡 Medium | Verified | 1 h |
| AEO-01 | Service pages lack answer-first blocks and price ranges | 🟡 Medium | Verified | 2–3 h |
| CONT-02 | Content claims "contact form", but no form exists | 🔵 Low | Verified | 10 min |
| ONP-02 | 58 meta descriptions over 160 characters | 🔵 Low | Verified | 1–2 h |
| ONP-03 | Blog posts output `og:type=website`; no `article:*` dates | 🔵 Low | Verified | 20 min |
| ONP-04 | `<meta name="keywords">` on all 310 pages | 🔵 Low | Verified | 10 min |
| LINK-02 | Footer link "Sustainability Report" points to `/about` | 🔵 Low | Verified | 10 min |
| TECH-04 | Two-hop redirect chain from `http://getjunkremovalsdubai.com` | 🔵 Low | Verified | 15 min |
| TECH-06 | Non-standard `Host:` directive in `robots.txt` | 🔵 Low | Verified | 5 min |
| TECH-07 | Missing security headers; `X-Powered-By` exposed | 🔵 Low | Verified | 30 min |
| IMG-03 | 320 KB 1024 px logo PNG used as icon; manifest declares 192×192 | 🔵 Low | Verified | 20 min |
| PERF-03 | Legacy and unused JavaScript (about 14 KiB + 21–29 KiB) | 🔵 Low | Verified (lab) | 1–2 h |
| A11Y-01 | Colour-contrast and heading-order failures on every tested template | 🔵 Low | Verified (lab) | 1–2 h |
| AEO-02 | No `llms.txt`; no machine-readable service/pricing summary | 🔵 Low | Verified | 1 h |

---

## 4. Detailed findings

### 🔴 Critical

#### TECH-01: `robots.txt` blocks Googlebot from `/_next/` (CSS, JS and 92% of images)
- **Status:** Verified
- **Affected URLs:** Site-wide (all 310 pages). Every `/_next/static/*` asset and every `/_next/image?url=…` image.
- **Source:** `app/robots.ts:9` → `disallow: ["/api/", "/_next/"]`
- **Evidence:**
  - Live `robots.txt` contains `Allow: /` and `Disallow: /_next/`. Google resolves conflicts by the **longest matching rule**, so `Disallow: /_next/` (7 characters) beats `Allow: /` (1 character).
  - The crawl found **2,049 of 2,237 `<img>` tags (92%)** with a `src` under `/_next/image?url=…`, including every blog hero. The page's only stylesheet (`/_next/static/chunks/*.css`) and all 10 JS chunks are under `/_next/static/`.
  - Lighthouse's "robots.txt is valid" check still passes, because it checks syntax, not what the rules block.
- **SEO impact:** Google Images cannot crawl or index nearly every image on the site, so image search and image-led SERP features get essentially nothing. Google renders pages without their CSS and JS, which Google explicitly warns against: layout, mobile usability and content visibility can be misjudged. The HTML is server-rendered, so text indexing still works, but rendering quality and image visibility are damaged site-wide.
- **Recommended fix:** Remove `"/_next/"` from the disallow list and keep `"/api/"`. If any `/_next/` subpath must be blocked, block only that path. Then use the URL Inspection "View crawled page" screenshot in GSC to confirm a full render.
- **Effort:** 15 minutes (plus resubmitting the sitemap).

### 🟠 High

#### TECH-02: 7 broken internal links (5 targets return 404)
- **Status:** Verified (each target fetched live → 404)
- **Source:** `data/blog.ts` (Markdown links inside post bodies)
- **Evidence:**

| Broken target | Linked from | Anchor |
|---|---|---|
| `/areas/al-quoz` | `/blog/where-to-legally-dump-junk-and-waste-in-dubai` | "Al Quoz" |
| `/areas/jebel-ali` | `/blog/where-to-legally-dump-junk-and-waste-in-dubai`, `/blog/dubai-integrated-waste-management-strategy-2030` | "Jebel Ali" |
| `/blog/decluttering-tips-for-small-apartments-dubai` | `/blog/how-to-clear-a-maids-room-in-a-apartment-dubai` | "small-apartment guide" |
| `/blog/how-to-declutter-a-small-apartment-in-dubai` | `/blog/how-to-dispose-of-an-old-garment-steamer-and-ironing-board-in-dubai` | "small apartment decluttering guide" |
| `/blog/how-to-dispose-of-old-appliances-in-dubai` | `/blog/how-to-dispose-of-an-old-fridge-in-dubai`, `/blog/how-to-dispose-of-an-old-microwave-in-dubai` | "appliance disposal guide" |

- **SEO impact:** Wasted link equity and crawl budget, a poorer user experience, and weaker topical links between the related guides.
- **Recommended fix:** Point the two declutter links to the live `/blog/decluttering-tips-for-small-apartments-in-dubai`. Point the appliance links to `/blog/where-to-recycle-and-dispose-appliances-in-dubai`. Al Quoz and Jebel Ali have no area pages, so either unlink them, link to `/areas`, or build those pages (Al Quoz holds most of Dubai's industrial and recycling yards and is relevant for a waste business). Add a build-time check that every internal Markdown link resolves to a known slug.
- **Effort:** 30 minutes (plus about 1 hour for an automated link check).

#### SD-01: FAQ answers are not in the HTML but are declared in `FAQPage` schema (60 pages)
- **Status:** Verified
- **Affected URLs:** `/faq`, all 10 `/services/*` and all 49 `/areas/*`
- **Source:** `components/sections/FAQList.tsx` renders the answer only when `isOpen` (`{isOpen && (<div …>{f.a}</div>)}`), with only index 0 open by default. Schema comes from `faqSchema()` in `lib/schema.ts`.
- **Evidence:** On live `/faq`, the answers "Card, bank transfer or cash on completion…" and "Yes — every job carries AED 10M…" appear **only** inside the JSON-LD and RSC script payload and are absent from the visible HTML. On `/areas/jumeirah-village-circle`, 1 of 3 schema answers is present in the visible markup.
- **SEO impact:** Google's structured-data policy requires marked-up content to be visible on the page, so this mismatch can make the markup ineligible or count as a structured-data quality violation. Hidden answers are also lost as indexable, citable page text for AI Overviews and answer engines. Since August 2023, Google shows FAQ rich results only on authoritative government and health sites, so the markup offers little SERP benefit here anyway.
- **Recommended fix:** Always render every answer in the DOM and toggle visibility with CSS or native `<details>/<summary>`. Keep `FAQPage` markup only where the answers are unique and visible, and accept that it now feeds AI and semantic understanding rather than rich results.
- **Effort:** 1–2 hours.

#### SD-02: 49 per-area `LocalBusiness` entities with contradictory NAP and placeholder data
- **Status:** Verified (markup). The legal-entity facts need external verification.
- **Affected URLs:** `/`, `/contact`, all 49 `/areas/*`
- **Source:** `lib/schema.ts` `organizationSchema(area)` (lines 13–87)
- **Evidence:**
  - Each area page outputs `"@type": ["LocalBusiness","ProfessionalService"]` with `name: "EcoHaul Dubai — <Area>"`, its own `@id` (`/areas/<slug>#localbusiness`), and `address.addressLocality: "<Area>"`. Every one also has `streetAddress: "The Opus by Omniyat, Level 12, Business Bay, Dubai"` and the same `geo` (25.1872, 55.2678) and phone.
  - `postalCode: "00000"`. The UAE does not use postcodes, so this is a placeholder.
  - `legalName: "EcoHaul Dubai LLC"` and `priceRange: "AED $$"` are hard-coded with no evidence on the site.
  - No `sameAs` (GBP, social profiles, directories). No `hasMap`.
- **SEO impact:** This tells Google there are 49 businesses with 49 localities at one street address. It contradicts the single GBP a service-area business can hold, weakens entity consolidation, and risks being treated as misleading local markup or doorway signals. Inconsistent NAP is a known local-pack ranking negative.
- **Recommended fix:** Output one `LocalBusiness` with a specific type such as `HomeAndConstructionBusiness` or `MovingCompany`, a stable `@id` of `/#organization`, the real registered address with no `postalCode`, `areaServed` as an array of the 49 communities, `sameAs` with GBP/social URLs and `hasMap`. On area pages, output a `Service` with `provider: {"@id": "/#organization"}` and `areaServed` set to that community, not a new `LocalBusiness`. Confirm `legalName` against the trade licence.
- **Effort:** 2–3 hours.

#### LOC-01: Area pages are thin and templated (doorway-page risk)
- **Status:** Verified (metrics). Ranking impact needs GSC.
- **Affected URLs:** all 49 `/areas/*` (e.g. `/areas/mudon` 335 words, `/areas/meydan` 340, `/areas/difc` 341)
- **Source:** `components/templates/AreaPageTemplate.tsx`, `data/areas.ts`
- **Evidence:**
  - Main content averages 360 words (range 335–392).
  - The average 5-gram Jaccard similarity between area pages is **0.56**, and the most similar pair reaches **0.73**. Only about 20% of each page's text is unique to it.
  - **35 of 49** pages use the same `defaultFaqs()` text with only the area name swapped.
  - Every page has the same "Why choose", the same 3-step process, the same first 6 services and the same CTA. The unique content is a one-sentence `shortBlurb`, a one-sentence `longBlurb`, and 3 highlight chips.
  - Area pages carry no internal links to related guides and no links to nearby areas.
- **SEO impact:** Google's spam policies describe doorway pages as many near-identical location pages that funnel users to one destination. Thin, swappable location pages are unlikely to rank in local organic results and can drag down how site-wide quality is assessed.
- **Recommended fix:** Prioritise the 10–15 communities with real demand (confirm with GSC and GBP insights). Give each one unique, useful local content: property and building types, building-management and move-out rules, service-elevator and permit notes, typical job examples with real photos, local drop-off and recycling routes, response times from the nearest crew, a community-specific FAQ, and links to relevant guides and nearby areas. For low-value communities, consider merging them into regional hub pages (e.g. "New Dubai", "Old Dubai", "Dubailand") or setting `noindex` until they are enriched.
- **Effort:** 2–4 hours per enriched area page. About 1 day for a consolidation plan.

#### CONT-01: Core service pages are thin compared with the blog
- **Status:** Verified
- **Affected URLs:** All 10 `/services/*` (381–401 words of main content each). Also `/services` (336), `/about` (274), `/contact` (149) and `/faq` (125 visible words).
- **Source:** `components/templates/ServicePageTemplate.tsx`, `data/services.ts`
- **Evidence:** The service pages are the primary conversion and money pages, yet carry about a third of the content depth of an average blog post (1,297 words). They contain no pricing (one "AED" mention in all of `data/services.ts`), no item lists with disposal routes, no real job examples and no links to the dozens of supporting guides.
- **SEO impact:** For competitive commercial terms ("furniture removal dubai", "villa clearance dubai", "junk removal dubai"), Google tends to rank pages that cover pricing, process, included and excluded items, proof and FAQs in depth. The blog may out-rank the service pages for their own commercial terms (see KW-01 and KW-02).
- **Recommended fix:** Expand each service page to roughly 900–1,500 words of useful content: price ranges and the factors that drive them, accepted and refused items, a step-by-step process, building and permit requirements, before-and-after jobs, real reviews, a service-specific FAQ, and contextual links to 4–8 supporting guides.
- **Effort:** 3–5 hours per page.

#### PERF-01: The `/blog` index ships 3.1 MB of HTML and 6,792 DOM nodes
- **Status:** Verified (lab)
- **Affected URL:** `/blog`
- **Source:** `app/blog/page.tsx` passes `getAllBlogPosts()` (full post objects including every `sections[]` body) into the client component `components/page-content/Blog.tsx` (`"use client"`).
- **Evidence:**
  - Live HTML is **3,136,749 bytes**, against 158 KB for the homepage.
  - A body sentence from an article ("Ten minutes of checking can be the difference…") appears in the `/blog` HTML, which confirms the full article bodies are serialized into the RSC payload.
  - All 244 cards render on one page with no pagination.
  - Lighthouse mobile: **Performance 48**, FCP 4.6 s, LCP 5.9 s, TBT 790 ms, TTI 7.5 s, DOM size 6,792 elements.
- **SEO impact:** A slow hub page with poor CWV. Googlebot may truncate very large HTML documents (it processes roughly the first 15 MB, so this is safe for now, but the page grows with every daily post). Crawl efficiency suffers. As the main blog hub, it also passes link equity inefficiently because one page holds 244 links.
- **Recommended fix:** Pass only the card fields to the client (slug, title, excerpt, category, cover image, date, reading time). Paginate with crawlable URLs (e.g. `/blog/page/2`) or create category hub pages (`/blog/category/eco-recycling`) with about 24 posts per page. Filter and search on the server or with lightweight client state over the card data.
- **Effort:** 3–6 hours.

#### EEAT-01: Unsubstantiated and contradictory trust claims
- **Status:** Needs external verification (the claims are verified as present. Whether they are true cannot be checked from here.)
- **Affected URLs:** `/`, `/about`, `/contact`, `/faq`, all service and area pages
- **Source:** `components/page-content/Home.tsx:17,194,199,230`, `components/page-content/About.tsx:16,38–41,117,126`, `components/page-content/Contact.tsx:16,26`, `components/page-content/Faq.tsx`, `data/areas.ts:19`, `data/services.ts`
- **Evidence:**
  - "ISO 14001 **Compliant**" (Home) against "ISO 14001 **Certified**" (About). Neither shows a certificate number or certifying body.
  - "Dubai Municipality Licensed" and "in collaboration with Dubai Municipality", with no permit or licence number.
  - "AED 10M comprehensive coverage" / "AED 10M comprehensive liability coverage", with no insurer named.
  - The landfill diversion figure is **98%** on the homepage and **95%** on About, Contact, FAQ and the meta description.
  - "10k+ metric tons diverted since 2018", "Founded in 2018", a "live tracking dashboard" and "digital waste manifests / certificate" for every pickup, none of them evidenced.
  - "typically arrive within 30 minutes" appears on **42 pages**.
  - The site has no customer reviews or testimonials, no named team members or owner, and no trade licence number.
- **SEO impact:** Trust is the most important E-E-A-T factor in Google's Search Quality Rater Guidelines. Unverifiable or contradictory claims make it harder to show trustworthiness, can be treated as deceptive, and may raise consumer-protection concerns in the UAE. AI answer engines also prefer entities whose claims are corroborated elsewhere.
- **Recommended fix:** Keep only the claims the business can prove, and link each to evidence (certificate number and body, DM permit or trade licence number, insurer name, the method behind the diversion rate). Pick one consistent diversion figure. Replace "within 30 minutes" with a realistic, qualified window. Add named leadership or crew bios, real reviews (with `Review` content tied to GBP, not self-serving `AggregateRating`), and real job photos.
- **Effort:** 2–4 hours of edits once the documents are gathered.

#### KW-01: Homepage and `/services/junk-removal-dubai` compete for "junk removal dubai"
- **Status:** Verified on-page. Ranking impact needs GSC.
- **Affected URLs:** `/` and `/services/junk-removal-dubai`. Also `/services/rubbish-removal-dubai` and `/services/same-day-junk-removal-dubai`.
- **Source:** `app/page.tsx`, `data/services.ts`
- **Evidence:**
  - Homepage title "Junk Removal Dubai | Same-Day Pickup & Disposal | EcoHaul". Service title "Junk Removal Dubai | EcoHaul Dubai" with H1 "Junk Removal Dubai".
  - The homepage's featured service (`SERVICES[0]`) is the same junk-removal service, and its hero image (`photo-1776885008664`) is reused as the service hero.
  - "Rubbish removal" and "same-day junk removal" target close variants of the same intent (0.37 average text similarity between service pages).
- **SEO impact:** Google may swap which URL ranks, splitting signals and suppressing both pages for the site's most valuable query.
- **Recommended fix:** Make the homepage the primary target for "junk removal dubai" (it holds the most authority). Re-angle `/services/junk-removal-dubai` to a distinct intent, such as "household & general junk removal" with item-level depth, or 301 it to `/` and repoint internal links. Differentiate "rubbish removal" (bagged household and construction rubbish) from "same day" (urgent booking, time windows, surcharge policy). Confirm the overlap with the GSC Performance report by filtering the query and comparing pages.
- **Effort:** 2–3 hours.

### 🟡 Medium

#### KW-02: Overlapping blog clusters likely to cannibalize
- **Status:** Verified (titles and slugs). Impact needs GSC.
- **Evidence:**
  - **Cost:** `how-much-does-junk-removal-cost-in-dubai`, `how-to-estimate-junk-removal-cost-in-dubai`, `what-factors-affect-junk-removal-prices-in-dubai`, plus `furniture-removal-cost-breakdown-dubai` and `house-and-villa-clearance-cost-guide-dubai`.
  - **Fridge:** `fridge-removal-dubai-preparation-guide`, `how-to-dispose-of-an-old-fridge-in-dubai`, `how-to-safely-dispose-of-refrigerators-ac-units-dubai`.
  - **Furniture donation:** `charity-furniture-collection-and-donation-dubai`, `where-to-donate-used-furniture-in-dubai`, `where-to-dispose-and-donate-old-furniture-dubai`, `how-to-sell-or-donate-used-furniture-in-dubai`.
  - **Appliances:** `where-to-donate-and-recycle-appliances-in-dubai` and `where-to-recycle-and-dispose-appliances-in-dubai`.
  - **Moving:** `junk-removal-before-moving-house-in-dubai`, `how-to-declutter-before-moving-in-dubai`, `villa-move-out-clearance-checklist-dubai`.
  - **Garden:** `how-to-dispose-of-garden-waste-in-dubai` against the service page `garden-waste-removal-dubai`.
- **SEO impact:** Diluted relevance and unstable rankings within each cluster.
- **Recommended fix:** In GSC, export the queries for each cluster. Where two URLs share more than about 50% of their impressions for the same queries, merge them into the stronger URL with a 301. Otherwise give each a clearly distinct angle in the title and H1 and link between them both ways. Make one pillar page per cluster (e.g. the cost guide) and link the others to it.
- **Effort:** 1–2 days.

#### LINK-01: Weak hub-and-spoke internal linking
- **Status:** Verified
- **Source:** `ServicePageTemplate.tsx:21` (`AREAS.slice(0, 10)`), `AreaPageTemplate.tsx:36` (`SERVICES.slice(0, 6)`), `Footer.tsx` (6 services, 5 areas)
- **Evidence:**
  - Service pages contain **no links to blog guides**, although 244 posts link to them.
  - Area pages link only to the first 6 of the 10 services (villa clearance, rubbish, bulky item and same-day are never linked from area pages).
  - Service pages link only to the first 10 of 49 areas.
  - Area pages have no links to nearby areas or to guides.
  - Across the crawl, **107 of 310 URLs** are linked from 2 or fewer distinct pages. Examples: `/areas/bluewaters-island`, `/areas/meydan`, `/areas/nad-al-sheba`, `/blog/junk-removal-vs-skip-hire-in-dubai`, `/blog/junk-removal-vs-man-and-van-dubai`.
- **SEO impact:** Money pages get little contextual equity from the large guide library, and deep pages depend mostly on the `/blog` index for discovery.
- **Recommended fix:** Add a "Guides for this service" block that uses the existing `relatedServices` field in reverse. Add "Nearby communities" and "Popular services" blocks with all 10 services to area pages. Rotate or curate footer links. Link the comparison guides (`vs-skip-hire`, `vs-man-and-van`) from the relevant service pages.
- **Effort:** 4–6 hours.

#### SD-03: `BlogPosting` author, date and image problems
- **Status:** Verified
- **Source:** `lib/schema.ts` `blogPostingSchema()`, `data/blog.ts`
- **Evidence:**
  - `author` is `{"@type":"Person","name":"EcoHaul Dubai Team"}` on 120 posts and `"The Bukhari Agency"` (an agency, not a person) on 7. There is no author `url`, no author page and no `sameAs`.
  - Only 1 of 244 posts has `updatedAt`, so `dateModified` equals `datePublished`, yet **179 posts** carry "Checked on dd/mm/2026" freshness statements.
  - `image` is a relative path (`/images/blog/…webp`) where Google recommends absolute URLs.
- **SEO impact:** Weak authorship signals for E-E-A-T. Google's article guidelines ask for the author's real name, or an `Organization` when there is no individual. Freshness signals are under-reported.
- **Recommended fix:** Use real named authors with bio pages (`/about/team/<name>`) and `Person` markup including `url` and `sameAs`, or set `author` to `{"@type":"Organization","@id":"/#organization"}`. Remove the agency as a byline. Set `updatedAt` whenever a post is materially revised. Output absolute image URLs, ideally with 16:9, 4:3 and 1:1 variants.
- **Effort:** 2–3 hours (plus writing the author bios).

#### TECH-03: Sitemap `lastmod` equals build time for every non-blog URL
- **Status:** Verified
- **Source:** `app/sitemap.ts` (`lastModified: now` for the home, hub, service, area and info entries)
- **Evidence:** All 66 non-blog `<lastmod>` values in the live sitemap are `2026-12-05T11:21:42Z`, the regeneration time. `changeFrequency` and `priority` are also set, and Google ignores both.
- **SEO impact:** Google ignores `lastmod` from sites where it is consistently inaccurate, which also weakens the accurate dates on the 244 blog URLs.
- **Recommended fix:** Store a real `updatedAt` for services, areas and static pages (or derive it from git commit dates at build time) and emit only that value. Optionally drop `changeFrequency` and `priority`.
- **Effort:** 1 hour.

#### TECH-05: No analytics or Search Console verification in the code
- **Status:** Needs external verification (GSC may be verified by DNS, and analytics may be configured outside the repo)
- **Evidence:** No `gtag`, GTM, `@vercel/analytics`, `@vercel/speed-insights`, Clarity or `google-site-verification` meta tag found in `app/`, `components/` or `lib/`.
- **SEO impact:** Without measurement, cannibalization, CWV field data and content ROI cannot be checked. Several findings in this report stay unconfirmed.
- **Recommended fix:** Confirm GSC (domain property) and Bing Webmaster Tools. Add GA4 or Vercel Web Analytics plus Speed Insights (gives real-user CWV). Track `tel:` and `wa.me` clicks as conversions.
- **Effort:** 1 hour.

#### LOC-02: Brand/domain mismatch and missing local trust signals
- **Status:** Verified on-site. Impact needs GBP and citation data.
- **Evidence:**
  - The domain `getjunkremovalsdubai.com` uses the brand "EcoHaul Dubai" (README: "getJunkremovalsdubai").
  - `twitter:creator` is `@EcoHaulDubai` on all 310 pages, and that account's existence and ownership are unverified.
  - No `sameAs`, no GBP or Maps link, no embedded map, no reviews, no trade licence number in the footer.
  - The office address (The Opus by Omniyat, Level 12) may not match GBP. A service-area business should hide its address on GBP if customers are not served there.
- **SEO impact:** Entity confusion between the domain name and the brand name, and weaker local-pack relevance and prominence.
- **Recommended fix:** Make sure the name, address and phone are identical across the site, schema, GBP and the top UAE directories (Yellow Pages UAE, Connect.ae, Dubizzle services, etc.). Add `sameAs`, a "Find us on Google" link and a review-request flow. Remove `twitter:creator` if the account does not exist.
- **Effort:** 2–4 hours on-site. Off-site citations are ongoing.

#### IMG-01: Blog hero images are heavily reused
- **Status:** Verified
- **Evidence:** 245 `coverImage` entries point to only 162 files. `garden-disposal-dubai-20260919-hero.webp` is used by 12 posts, `spring-cleaning-decluttering-garage-dubai.webp` by 9, `old-appliance-disposal-routes-dubai-hero.webp` by 7, and several others by 5–6. The cover also becomes the `og:image`.
- **SEO impact:** Duplicate images weaken image-search relevance and Discover eligibility (both favour unique, relevant, large images), and produce identical social previews for different articles. This follows the current internal policy of reusing existing blog images, so it is a deliberate trade-off to reconsider.
- **Recommended fix:** Commission or generate unique hero images for the highest-traffic posts and for every new money-adjacent post. Keep reuse for in-body illustrations only.
- **Effort:** Ongoing.

#### IMG-02: Stock Unsplash images hot-linked on money pages and as `og:image`
- **Status:** Verified
- **Evidence:**
  - 188 `<img>` tags load `images.unsplash.com` directly.
  - All service, area, home and about heroes are Unsplash stock (proxied through `/_next/image`).
  - 79 pages use an Unsplash URL as `og:image`, including the site default in `lib/seo.ts:11`.
  - `createMetadata` declares every OG image as 1200×800, whatever its real size.
- **SEO impact:** Stock imagery adds no first-hand experience signal (the first "E" in E-E-A-T). Hot-linked OG images depend on a third party, and the site cannot own image-search rankings for them.
- **Recommended fix:** Replace them with real crew, truck and job photos hosted under `/images/`, with descriptive filenames and alt text. Create a branded 1200×630 default OG image.
- **Effort:** 1–2 days (photography plus swap-in).

#### PERF-02: Template pages are slow on mobile (lab)
- **Status:** Verified (lab only). Field data needed.
- **Evidence (Lighthouse 12, mobile, simulated throttling):**

| Page | Perf | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|
| `/` | 76 | 1.3 s | 2.8 s | 790 ms | 0 |
| `/services/junk-removal-dubai` | 80 | 1.0 s | 4.4 s | 250 ms | 0 |
| `/areas/dubai-marina` | 71 | 1.3 s | 4.5 s | 510 ms | 0 |
| `/blog/how-much-does-junk-removal-cost-in-dubai` | 71 | 1.1 s | 4.3 s | 560 ms | 0 |
| `/blog` | 48 | 4.6 s | 5.9 s | 790 ms | 0 |

  The LCP element on every template is the hero `<img>`. The "LCP request discovery" check fails. Main-thread work is 2.7–3.8 s and render-blocking requests are flagged. Lighthouse also warned that the test CPU is slower than its calibration.
- **SEO impact:** LCP above 2.5 s and high TBT (a proxy for INP) put the Core Web Vitals assessment at risk.
- **Recommended fix:** Serve heroes from local, pre-sized WebP/AVIF files instead of remote Unsplash originals. Set `sizes` correctly so mobile does not request 1200–3840 px images. Keep `priority`/`fetchPriority="high"` on the hero only. Make `FAQList`, `Header` and `Blog` smaller client islands. Re-check with CrUX/Speed Insights field data.
- **Effort:** 3–5 hours.

#### ONP-01: 30 titles exceed 60 characters
- **Status:** Verified
- **Source:** `app/blog/[slug]/page.tsx` fallback `${post.title} | EcoHaul Dubai Journal` when `seoTitle` is not set
- **Evidence:** 30 titles exceed 60 characters. Examples: `/blog/villa-move-out-clearance-checklist-dubai` (91 chars), `/blog/junk-removal-vs-man-and-van-dubai` (89), `/blog/furniture-removal-cost-breakdown-dubai` (85), `/blog/how-much-does-junk-removal-cost-in-dubai` (84). These are often the highest-value commercial guides.
- **SEO impact:** Truncated SERP titles and a higher chance Google rewrites them, which lowers CTR.
- **Recommended fix:** Add a `seoTitle` of 50–60 characters to the older posts that lack one. Drop the suffix when the title is over about 45 characters.
- **Effort:** 1 hour.

#### AEO-01: Service pages lack answer-first and pricing content for AI answers
- **Status:** Verified
- **Evidence:** The blog has strong answer-first summaries (179 posts open with a direct answer and a "Checked on" date). Service pages have no concise definitional answer, no AED price ranges, no "what's included / excluded" table, and no data an AI answer engine can quote. Only 1 "AED" mention exists in `data/services.ts`.
- **SEO impact:** Low chance of being cited in AI Overviews, ChatGPT or Perplexity for commercial questions such as "how much does junk removal cost in Dubai", where competitors that publish price ranges get cited.
- **Recommended fix:** Add a 40–60-word answer block, a price-range table (e.g. single item, quarter load, full truck, villa) with its assumptions, and an included/excluded list to each service page. Mark them up as `Offer`/`PriceSpecification` within the `Service` schema.
- **Effort:** 2–3 hours.

### 🔵 Low

#### CONT-02: Content refers to a contact form that does not exist
- **Status:** Verified. **Source:** `data/areas.ts:26` ("use the contact form"). `components/page-content/Contact.tsx` contains no `<form>`. **Affects:** the 35 area pages using the default FAQs. **Impact:** A minor trust and UX inaccuracy. **Fix:** Reword it, or add a working form. **Effort:** 10 minutes.

#### ONP-02: 58 meta descriptions exceed 160 characters
- **Status:** Verified. **Evidence:** Up to 200 characters (e.g. `/blog/how-to-dispose-of-an-old-shoe-rack-and-shoe-cabinet-in-dubai` at 200, `/blog/how-to-dispose-of-old-sound-systems-and-speakers-in-dubai` at 192). Blog descriptions come from `excerpt`. **Impact:** Truncation in the SERP. **Fix:** Add an optional `metaDescription` field of 140–160 characters. **Effort:** 1–2 hours.

#### ONP-03: Blog posts output `og:type=website` with no article dates
- **Status:** Verified. **Source:** `app/blog/[slug]/page.tsx` calls `createMetadata` without `type: "article"`, `publishedTime` or `modifiedTime`, although `lib/seo.ts` supports them. **Evidence:** All 244 posts have `og:type=website`. **Impact:** Weaker article signals for social platforms and some crawlers. **Fix:** Pass `type: "article"`, `publishedTime: post.publishedAt` and `modifiedTime: post.updatedAt`. **Effort:** 20 minutes.

#### ONP-04: `<meta name="keywords">` on all 310 pages
- **Status:** Verified. **Source:** `lib/seo.ts` default `keywords`. **Impact:** Google ignores it, and it shows the keyword strategy to competitors. **Fix:** Remove it. **Effort:** 10 minutes.

#### LINK-02: Misleading footer anchor
- **Status:** Verified. **Source:** `components/layout/Footer.tsx:10` (`"Sustainability Report"` → `/about`). There is no sustainability report. The "Electronic Junk Removal" link points to the appliance service. **Impact:** A misleading anchor and a trust issue. **Fix:** Publish a real report page or rename the link. **Effort:** 10 minutes.

#### TECH-04: Redirect chain from the bare HTTP domain
- **Status:** Verified. **Evidence:** `http://getjunkremovalsdubai.com/` → 308 → `https://getjunkremovalsdubai.com/` → 308 → `https://www.getjunkremovalsdubai.com/` (2 hops). The other variants take 1 hop. **Impact:** Minor latency and equity loss on old links. **Fix:** In Vercel domain settings, redirect the apex domain on HTTP straight to `https://www.`. **Effort:** 15 minutes.

#### TECH-06: Non-standard `Host:` directive in `robots.txt`
- **Status:** Verified. **Source:** `app/robots.ts:12` (`host`). **Impact:** Google ignores it (it was a Yandex directive) and it adds noise. **Fix:** Remove it. **Effort:** 5 minutes.

#### TECH-07: Security headers missing; `X-Powered-By: Next.js` exposed
- **Status:** Verified. **Evidence:** Only HSTS is present. There is no `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy` or `Permissions-Policy`. **Impact:** Not a ranking factor, but part of overall page experience and trust. **Fix:** Add `headers()` in `next.config.ts` and set `poweredByHeader: false`. **Effort:** 30 minutes.

#### IMG-03: Oversized logo used as icon; manifest size mismatch
- **Status:** Verified. **Evidence:** `public/dubai-junk-removal-logo.png` is 1024×1024 and 320 KB. It is used as a PNG favicon, `apple-touch-icon` and `logo`, and `app/manifest.ts` declares it as `192x192`. **Impact:** Wasted bytes and an invalid manifest icon size. Google's favicon and logo guidance expects a square image of at least 112 px, which is met. **Fix:** Export 180, 192 and 512 px PNGs and correct the manifest sizes. **Effort:** 20 minutes.

#### PERF-03: Legacy and unused JavaScript
- **Status:** Verified (lab). **Evidence:** Lighthouse estimates about 14 KiB of legacy polyfills and 21–29 KiB of unused JS on every template. **Fix:** Set a modern `browserslist` and trim client components (the `Header`'s `usePathname`, `FAQList`). **Effort:** 1–2 hours.

#### A11Y-01: Colour-contrast and heading-order failures
- **Status:** Verified (lab, all 5 templates). **Evidence:** Lighthouse `color-contrast` and `heading-order` fail. The footer uses `<h4>` column titles with no `<h3>` before them, and the homepage card headings skip levels. Accessibility scores are 94–95. **Impact:** Indirect effects on UX and agent/AI parsing. **Fix:** Raise the muted-text contrast and change the footer headings to non-heading elements or a correct level. **Effort:** 1–2 hours.

#### AEO-02: No `llms.txt` or machine-readable business summary
- **Status:** Verified (`/llms.txt` returns 404). **Impact:** Small. Google ignores `llms.txt`, and other AI systems use it inconsistently. AI crawlers are allowed by `robots.txt` (a positive). **Fix:** Optionally publish `llms.txt` listing the services, areas, contact details and the key guides. **Effort:** 1 hour.

---

## 5. Recommendations (not defects)

| # | Recommendation | Rationale |
|---|---|---|
| R1 | Add Arabic versions of the core service and area pages, with `hreflang` (`en-AE`, `ar-AE`, `x-default`) | A meaningful share of Dubai searches are in Arabic, and the site currently cannot rank for any of them |
| R2 | Build area pages for Al Quoz, Jebel Ali and Dubai Investments Park industrial zones (if served) | They are already linked from guides, and they are where commercial and industrial clearance demand sits |
| R3 | Publish real case studies (`/projects/<job>`) with photos, volume, the disposal routes used and a customer quote | The strongest E-E-A-T "Experience" signal for a local service |
| R4 | Add an image sitemap or ensure image URLs are crawlable after TECH-01 is fixed | Speeds up image indexing |
| R5 | Treat `FAQPage` markup as a semantic aid only, not a rich-result play | Google restricted FAQ rich results in 2023 |
| R6 | Set up IndexNow (Bing/Yandex) for the daily posts | Faster discovery outside Google; Bing feeds Copilot and ChatGPT search |
| R7 | Add a build-time SEO lint (title/description length, broken internal links, missing `seoTitle`) to CI | Prevents regressions as one or more posts are added daily |
| R8 | Consider `BreadcrumbList` on the homepage-adjacent hubs, plus an `ItemList` on `/services` and `/areas` | Clearer hierarchy for search engines and agents |

## 6. Findings that need external data

| Ref | What to check | Data source |
|---|---|---|
| KW-01, KW-02 | Which URLs share impressions for the same queries | GSC → Performance → filter query, compare pages |
| LOC-01 | Which area pages get impressions or clicks; which to enrich, merge or noindex | GSC page report, GBP insights |
| PERF-01/02 | Real-user LCP, INP and CLS (p75) | CrUX / PSI with an API key, Vercel Speed Insights |
| TECH-01 | Render and resource fetch after the fix | GSC URL Inspection → View crawled page |
| SD-01/02/03 | Structured-data eligibility and warnings | Rich Results Test, GSC Enhancements reports |
| EEAT-01 | Certificates, licences, insurance, founding year | Business documents |
| LOC-02 | GBP name, category, address mode, reviews, citation NAP consistency | GBP dashboard, citation audit (BrightLocal/Whitespark/DataForSEO) |
| — | Backlink profile, toxic links, competitor gap | Ahrefs/Moz/Bing Webmaster Tools |
| — | AI-answer citations for "junk removal dubai" style queries | Manual checks or an AI-visibility tool |

## 7. What is working well (verified)

- All 310 sitemap URLs return **200**. Unknown slugs return true **404s**. Legacy area slugs **301** correctly (`/areas/jvc` → `/areas/jumeirah-village-circle`). Trailing slashes 308 to the canonical form.
- One self-referencing absolute **canonical** per page. Tracking parameters (`?utm_source=`) canonicalize to the clean URL.
- **Unique titles, descriptions and H1s** on all 310 pages, with exactly **one H1** each.
- `html lang="en-AE"`, `index, follow`, `max-image-preview:large`, no stray `noindex`.
- **Valid JSON-LD on every page** (0 parse errors), with a linked `@id` graph (WebSite → Organization, WebPage → BreadcrumbList) and `BlogPosting` on all 244 articles.
- **Scheduled publishing** is handled safely: future posts are hidden from every public accessor, the sitemap and `generateStaticParams`, and a daily cron revalidates the pages.
- **CLS is 0** on every tested template. Fonts are self-hosted through `next/font` with `display: swap`.
- **All images have alt text** (0 missing), mostly descriptive.
- The blog is substantial (average 1,297 words, maximum 2,058) and cites government sources (`dm.gov.ae` 62 links, `dewa.gov.ae`, `u.ae`, `dubailand.gov.ae`). Most posts open with an answer-first summary and a "Checked on" date, which is good for AEO and GEO.
- AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) are not blocked.

---

*Audit performed without modifying application code, content or deployment. Raw crawl data, HTML snapshots and Lighthouse JSON were written only to a temporary session folder outside the repository.*
