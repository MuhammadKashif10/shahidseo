/**
 * Static SEO regression checks (SYSTEM, TECH-02, ONP-01..03, EEAT-01).
 * Runs before every build (npm run build -> prebuild) and in `npm run seo:check`.
 * Errors fail the build; warnings are printed only.
 *
 *  - every internal Markdown link in articles and FAQs points to a real route
 *  - service, area, cluster and guide slugs exist and are unique
 *  - titles and meta descriptions are present, unique and within length
 *  - unsupported business claims do not reappear in site copy
 *  - published-post count and scheduled posts (informational)
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { BLOG_POSTS, getPublishedBlogPosts, CATEGORY_SLUGS } from "@/data/blog";
import { SERVICES } from "@/data/services";
import { AREAS } from "@/data/areas";
import { BLOG_CLUSTERS } from "@/data/blog-clusters";
import { LICENCE_INTERNAL } from "@/data/business-internal";
import { daysUntilLicenceExpiry } from "@/lib/licence";

const errors: string[] = [];
const warnings: string[] = [];
const err = (m: string) => errors.push(m);
const warn = (m: string) => warnings.push(m);

const blogSlugs = new Set(BLOG_POSTS.map((p) => p.slug));
const serviceSlugs = new Set(SERVICES.map((s) => s.slug));
const areaSlugs = new Set(AREAS.map((a) => a.slug));
const staticRoutes = new Set(["/", "/about", "/contact", "/faq", "/services", "/areas", "/blog"]);
const categoryRoutes = new Set(Object.values(CATEGORY_SLUGS).map((c) => `/blog/category/${c}`));

function routeExists(href: string): boolean {
  const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  if (staticRoutes.has(path) || categoryRoutes.has(path)) return true;
  const m = path.match(/^\/(blog|services|areas)\/([^/]+)$/);
  if (!m) return false;
  return (m[1] === "blog" ? blogSlugs : m[1] === "services" ? serviceSlugs : areaSlugs).has(m[2]);
}

function checkLinks(text: string, where: string) {
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    const href = m[2];
    if (
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      href.startsWith("#")
    )
      continue;
    if (!routeExists(href)) err(`Broken internal link in ${where}: ${href}`);
  }
}

// 1. Duplicate slugs
const dupes = (list: string[]) => list.filter((s, i) => list.indexOf(s) !== i);
for (const d of dupes(BLOG_POSTS.map((p) => p.slug))) err(`Duplicate blog slug: ${d}`);
for (const d of dupes(SERVICES.map((s) => s.slug))) err(`Duplicate service slug: ${d}`);
for (const d of dupes(AREAS.map((a) => a.slug))) err(`Duplicate area slug: ${d}`);

// 2. Article links, titles and descriptions
const titles = new Map<string, string>();
for (const p of BLOG_POSTS) {
  const where = `/blog/${p.slug}`;
  for (const s of p.sections) {
    for (const c of s.content) checkLinks(c, where);
    for (const li of s.listItems ?? []) checkLinks(li, where);
    if (s.callout) checkLinks(s.callout.text, where);
  }
  for (const r of p.relatedServices ?? [])
    if (!serviceSlugs.has(r)) err(`${where}: unknown related service ${r}`);
  for (const r of p.relatedAreas ?? [])
    if (!areaSlugs.has(r)) err(`${where}: unknown related area ${r}`);
  if (!p.coverImage.startsWith("/"))
    err(`${where}: cover image is not a local file (${p.coverImage})`);
  const title = p.seoTitle ?? p.title;
  if (title.length > 65) warn(`${where}: title ${title.length} chars (add a shorter seoTitle)`);
  const desc = p.metaDescription ?? p.excerpt;
  if (desc.length > 165) warn(`${where}: description ${desc.length} chars (add metaDescription)`);
  if (desc.length < 70) warn(`${where}: description only ${desc.length} chars`);
  const key = title.toLowerCase();
  if (titles.has(key)) err(`Duplicate title "${title}" on ${where} and ${titles.get(key)}`);
  titles.set(key, where);
}

// 3. Services and areas
for (const s of SERVICES) {
  const where = `/services/${s.slug}`;
  if (s.metaTitle.length > 65) warn(`${where}: metaTitle ${s.metaTitle.length} chars`);
  if (s.metaDescription.length > 165)
    warn(`${where}: metaDescription ${s.metaDescription.length} chars`);
  for (const g of s.guides) if (!blogSlugs.has(g)) err(`${where}: unknown guide ${g}`);
  for (const r of s.related)
    if (!serviceSlugs.has(r)) err(`${where}: unknown related service ${r}`);
  for (const f of s.faqs) checkLinks(f.a, where);
}
for (const a of AREAS) {
  const where = `/areas/${a.slug}`;
  if (a.metaDescription.length > 165)
    warn(`${where}: metaDescription ${a.metaDescription.length} chars`);
  for (const g of a.guides) if (!blogSlugs.has(g)) err(`${where}: unknown guide ${g}`);
  for (const r of a.services) if (!serviceSlugs.has(r)) err(`${where}: unknown service ${r}`);
  for (const n of a.nearby) if (!areaSlugs.has(n)) err(`${where}: unknown nearby area ${n}`);
  for (const f of a.faqs) checkLinks(f.a, where);
}
for (const d of dupes(AREAS.map((a) => a.metaDescription)))
  err(`Duplicate area meta description: ${d.slice(0, 60)}…`);

// 4. Clusters
for (const c of BLOG_CLUSTERS) {
  for (const m of [c.pillar, ...c.members])
    if (!blogSlugs.has(m.slug)) err(`Cluster ${c.id}: unknown post ${m.slug}`);
  if (c.service && !serviceSlugs.has(c.service))
    err(`Cluster ${c.id}: unknown service ${c.service}`);
}

// 5. Unsupported claims in site copy (components and service/area data). Articles are excluded:
//    they may discuss certifications or regulations as general information.
const BANNED: [RegExp, string][] = [
  [/ISO\s*14001/i, "ISO 14001 claim"],
  [/AED\s*10\s*M/i, "insurance value claim"],
  [/\b(9[0-9])\s*%\+?\s*(of|diversion|recycl)/i, "diversion percentage claim"],
  [/within\s+30\s+minutes|30[- ]min(ute)?s?\s+response/i, "30-minute response claim"],
  [/since\s+2018|founded\s+in\s+2018/i, "founding year claim"],
  [/licensed\s+and\s+insured|fully\s+insured/i, "licence/insurance claim"],
  [/live\s+(crew\s+)?tracking/i, "live tracking claim"],
  [/5-star\s+rated|#1\s/i, "rating/ranking claim"],
  [/images\.unsplash\.com/i, "hotlinked Unsplash image"],
  [
    /municipality[- ]licen[cs]ed|licen[cs]ed\s+by\s+(the\s+)?dubai\s+municipality|in\s+collaboration\s+with\s+dubai\s+municipality/i,
    "Dubai Municipality licensing/collaboration claim",
  ],
  [/10\s*,?000\+?\s*(metric\s+)?tons|10k\+?\s*(metric\s+)?tons/i, "tonnage claim"],
  [/EcoHaul\s+Dubai\s+L\.?L\.?C/i, "unsupported legal name"],
  [/The\s+Opus\s+by\s+Omniyat/i, "unverified office address (keep it in data/business.ts only)"],
];
function walk(dir: string, out: string[] = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|mjs)$/.test(f)) out.push(p);
  }
  return out;
}
const copyFiles = [
  ...walk("components"),
  ...walk("app"),
  "data/services.ts",
  "data/business.ts",
  ...walk("data/area-content"),
];
for (const f of copyFiles) {
  const src = readFileSync(f, "utf8");
  for (const [re, label] of BANNED) {
    // The unverified address is kept in the business config (not displayed).
    if (
      f.replace(/\\/g, "/").endsWith("data/business.ts") &&
      label.startsWith("unverified office address")
    )
      continue;
    if (re.test(src)) err(`${f}: ${label} (${src.match(re)?.[0]}) — verify with the owner first`);
  }
}

// 5b. Internal licence data must never be imported by rendering code or copied into copy files.
for (const f of [...walk("components"), ...walk("app")]) {
  if (readFileSync(f, "utf8").includes("business-internal"))
    err(`${f}: imports internal licence data; use lib/licence.ts`);
}
for (const v of [
  LICENCE_INTERNAL.commercialRegistrationNumber,
  LICENCE_INTERNAL.dcciMembershipNumber,
]) {
  for (const f of copyFiles)
    if (readFileSync(f, "utf8").includes(v)) err(`${f}: contains an internal registration number`);
}

// 5c. Licence expiry (never extended automatically).
const days = daysUntilLicenceExpiry();
if (days < 0)
  warn(
    `Trade licence expired ${-days} day(s) ago (${LICENCE_INTERNAL.expiryDate}): credentials are hidden until renewed details are entered.`,
  );
else if (days <= 30)
  warn(
    `Trade licence expires in ${days} day(s) (${LICENCE_INTERNAL.expiryDate}): obtain the renewed licence and update data/business.ts and data/business-internal.ts.`,
  );

// 6. Publishing status (informational)
const published = getPublishedBlogPosts();
const scheduled = BLOG_POSTS.length - published.length;

for (const w of warnings) console.warn(`  warn  ${w}`);
for (const e of errors) console.error(`  ERROR ${e}`);
console.log(
  `seo-check: ${BLOG_POSTS.length} posts (${published.length} published, ${scheduled} scheduled), ${SERVICES.length} services, ${AREAS.length} areas — ${errors.length} errors, ${warnings.length} warnings`,
);
process.exit(errors.length ? 1 : 0);
