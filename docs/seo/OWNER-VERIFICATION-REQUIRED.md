# Owner verification required (EEAT-01, LOC-02)

Nothing below was invented. These are claims that were **removed** from the site because no evidence was available,
and business facts that need confirming before they are shown or added to structured data.
Single source of truth for business facts: `data/business.ts`.

## 1. Claims removed from site copy (re-add only with evidence)
| Claim (previous wording) | Where it was | What is needed to restore it |
|---|---|---|
| "ISO 14001 Compliant / Certified" | Home trust bar, About | Certificate number + issuing body |
| "Dubai Municipality Licensed", "Fully licensed and insured" | About, Contact, services | The DET trade licence (822242) does **not** substantiate Dubai Municipality licensing or collaboration. Needs a separate DM permit. |
| "AED 10M liability coverage" | Home, FAQ | Insurance policy schedule |
| "95% / 98% diverted from landfill", "95%+ recycled" | Home, About, Contact, FAQ, Areas, area template | Measured diversion data per period (weighbridge / recycler receipts) |
| "Founded in 2018", "10k+ metric tons since 2018" | About | Use the licence issue date (25 Dec 2018) only as "licence issued", not as a brand founding date; tonnage needs records |
| "30-minute response", "arrive within 30 minutes" | Home, Areas, Contact, FAQ, services | Not offered as a guarantee; same-day is now "subject to availability" |
| "Live tracking dashboard", "digital waste manifests", "environmental impact report" | About, CTA | Only if the system exists and is offered to every customer |
| "120 Junk Experts", "#1 Sustainable Junk Removal", "5-star rated", "Net-Zero Commitment" | Areas, Home, services | Staff numbers / public review source / published commitment |
| "NDA", "certified destruction", "Insured & Bonded", "12 cubic metres" truck capacity | old service data | Contract template / vehicle spec |

The build now fails (`scripts/seo-check.ts`, prebuild) if any of these phrases reappear in site copy.

## 2. Business facts to confirm
- **Office address** "The Opus by Omniyat, Level 12, Business Bay": the supplied licence details do not include an address, so it is **no longer displayed** (Contact and footer) and is not in structured data. Supply the licence-registered address to restore it.
- **Operating relationship:** confirmed by the owner on 2026-12-07 (EcoHaul Dubai is operated by Muhammad Sharif Ramzan Transport L.L.C, Dubai trade licence 822242, DET). `BUSINESS.legalEntity.operatingRelationshipConfirmed` is `true`, so the footer, About and Contact credentials and the schema `legalName`/`identifier` are shown.
- **Licence expiry: 24 December 2026.** After that date the credentials hide themselves automatically: the daily cron at 00:05 Dubai marks every page stale and `lib/licence.ts` checks the expiry in Asia/Dubai time; test with `npm run test:licence`. When the licence is renewed, enter the new issue/expiry dates from the renewed document. Never extend the date without the document. The build warns from 30 days before expiry.
- **Hours** "24/7 across Dubai" — confirm this is genuinely true for bookings; otherwise update `hours` / `openingHours24x7`.
- **Payment methods** Cash, Credit Card, Bank Transfer — confirm.
- **Brand/logo mismatch**: the logo artwork reads "DUBAI JUNK REMOVAL" while the site brand is "EcoHaul Dubai". Not changed (brand changes were out of scope) — decide which name is used on GBP, signage and the logo.
- **Google Business Profile / Maps / Google reviews:** intentionally **not** integrated (owner instruction, 2026-12-07).
- **Social profiles** → `sameAs` (none were verifiable; previous references removed).
- **Reviews:** no review display is implemented. Do not add review or aggregateRating schema.
- **Blog bylines/experience**: several articles contain first-person experience statements ("we regularly arrive at flats…"). Confirm they reflect real jobs; if a named author exists, add their name and role.

## 3. Area content to spot-check
Written individually from public knowledge; check before relying on them:
- Nearby lists are approximate for: Al Barari, Damac Hills 2, Mudon, The Villa, Nad Al Sheba, JVT, d3, Mirdif, International City, DSO, Town Square, Remraam, Discovery Gardens.
- Developer names not checked against a source: Dubai Investments Park (Dubai Investments), Motor City and Green Community (Union Properties).
- JVT FAQ mentions trampoline dismantling — confirm the crew offers this.

## 4. Environment variables to set in Vercel (none are committed)
`NEXT_PUBLIC_GA_MEASUREMENT_ID` or `NEXT_PUBLIC_GTM_ID`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `INDEXNOW_KEY`, `CRON_SECRET` (already required). See `.env.example`.
