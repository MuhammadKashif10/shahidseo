#!/usr/bin/env node
/**
 * SEO regression crawler (no dependencies).
 *
 * Crawls every URL in the sitemap of a running site (local `next start` or a
 * deployment), follows internal links, and checks status codes, canonicals,
 * titles, descriptions, H1s, robots meta, JSON-LD validity, internal links and
 * image availability. Sitemap URLs are rewritten to the base URL so a local
 * production build can be crawled with production canonicals.
 *
 * Usage:
 *   node scripts/seo-crawl.mjs --base http://localhost:3000 [--out report.json]
 *        [--canonical-host https://www.getjunkremovalsdubai.com] [--images]
 *
 * Exit code 1 when any error-level problem is found.
 */
import { writeFileSync } from "node:fs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => {
    if (a.startsWith("--"))
      acc.push([a.slice(2), all[i + 1]?.startsWith("--") ? true : (all[i + 1] ?? true)]);
    return acc;
  }, []),
);
const BASE = String(args.base ?? "http://localhost:3000").replace(/\/$/, "");
const CANONICAL_HOST = String(
  args["canonical-host"] ?? "https://www.getjunkremovalsdubai.com",
).replace(/\/$/, "");
const CHECK_IMAGES = Boolean(args.images);
const CONCURRENCY = Number(args.concurrency ?? 6);

const toLocal = (u) => u.replace(CANONICAL_HOST, BASE);
const toPath = (u) => {
  const url = new URL(u, BASE);
  return (url.pathname.replace(/\/$/, "") || "/") + url.search;
};

async function get(url, method = "GET") {
  const t = Date.now();
  try {
    const res = await fetch(url, {
      method,
      redirect: "manual",
      headers: { "user-agent": "SEO-Regression-Crawler/1.0" },
    });
    const body = method === "GET" ? await res.text() : "";
    return { status: res.status, headers: res.headers, body, ms: Date.now() - t };
  } catch (e) {
    return { status: 0, headers: new Headers(), body: String(e), ms: Date.now() - t };
  }
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? decode(m[1]) : null;
};

function analyse(path, html) {
  const head = html.split("</head>")[0];
  const metas = [...head.matchAll(/<meta\s[^>]*>/gi)].map((m) => m[0]);
  const meta = (key) => {
    const tag = metas.find((t) => attr(t, "name") === key || attr(t, "property") === key);
    return tag ? attr(tag, "content") : null;
  };
  const links = [...head.matchAll(/<link\s[^>]*>/gi)].map((m) => m[0]);
  const canonical = links.filter((l) => attr(l, "rel") === "canonical").map((l) => attr(l, "href"));
  const title = decode((head.match(/<title>([\s\S]*?)<\/title>/i) ?? [])[1] ?? "").trim();
  const noScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "");
  const headings = [...noScripts.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: decode(m[2].replace(/<[^>]+>/g, ""))
      .replace(/\s+/g, " ")
      .trim(),
  }));
  const main = (noScripts.match(/<main[\s\S]*?<\/main>/i) ?? [noScripts])[0];
  const words = decode(main.replace(/<[^>]+>/g, " ")).match(/[A-Za-z0-9'’-]+/g)?.length ?? 0;
  const ld = [];
  let ldErrors = 0;
  for (const m of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      ld.push(JSON.parse(m[1]));
    } catch {
      ldErrors++;
    }
  }
  const types = new Set();
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (o && typeof o === "object") {
      const t = o["@type"];
      if (t) (Array.isArray(t) ? t : [t]).forEach((x) => types.add(x));
      Object.values(o).forEach(walk);
    }
  };
  walk(ld);
  const anchors = [...noScripts.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map(
    (m) => ({
      href: decode(m[1]),
      text: decode(m[2].replace(/<[^>]+>/g, " "))
        .replace(/\s+/g, " ")
        .trim(),
    }),
  );
  const internal = [];
  for (const a of anchors) {
    if (/^(tel:|mailto:|#|javascript:)/.test(a.href)) continue;
    const u = new URL(a.href, BASE + path);
    const host = u.origin;
    if (host === BASE || host === CANONICAL_HOST || u.hostname === "getjunkremovalsdubai.com") {
      internal.push({ path: (u.pathname.replace(/\/$/, "") || "/") + u.search, text: a.text });
    }
  }
  const imgs = [...noScripts.matchAll(/<img\s[^>]*>/gi)].map((m) => ({
    src: attr(m[0], "src"),
    alt: attr(m[0], "alt"),
    loading: attr(m[0], "loading"),
    fetchpriority: attr(m[0], "fetchpriority") ?? attr(m[0], "fetchPriority"),
  }));
  return {
    title,
    description: meta("description"),
    robots: meta("robots"),
    keywordsMeta: meta("keywords") !== null,
    ogType: meta("og:type"),
    ogImage: meta("og:image"),
    ogImageWidth: meta("og:image:width"),
    ogImageHeight: meta("og:image:height"),
    publishedTime: meta("article:published_time"),
    canonical,
    h1: headings.filter((h) => h.level === 1).map((h) => h.text),
    headingLevels: headings.map((h) => h.level),
    words,
    ldTypes: [...types].sort(),
    ldErrors,
    ld,
    internal,
    imgs,
  };
}

async function pool(items, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return out;
}

const errors = [];
const warnings = [];
const err = (path, msg) => errors.push({ path, msg });
const warn = (path, msg) => warnings.push({ path, msg });

const robots = await get(`${BASE}/robots.txt`);
const sitemapRes = await get(`${BASE}/sitemap.xml`);
const sitemapUrls = [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapPaths = sitemapUrls
  .filter((u) => !/\.(png|jpe?g|webp|avif)$/i.test(u))
  .map((u) => toPath(toLocal(u)));
const sitemapHasLastmodNow = (sitemapRes.body.match(/<lastmod>/g) ?? []).length;
if (/Disallow:\s*\/_next\//i.test(robots.body))
  err("/robots.txt", "robots.txt blocks /_next/ (CSS, JS and optimised images)");
if (/^Host:/im.test(robots.body)) warn("/robots.txt", "non-standard Host directive");
if (/<priority>|<changefreq>/.test(sitemapRes.body))
  warn("/sitemap.xml", "sitemap contains priority/changefreq");

const seen = new Map();
const queue = [...new Set(sitemapPaths)];
const extra = String(args.extra ?? "")
  .split(",")
  .filter(Boolean);
queue.push(...extra);

async function crawl(path) {
  if (seen.has(path)) return;
  seen.set(path, null);
  const res = await get(BASE + path);
  const rec = {
    path,
    status: res.status,
    ms: res.ms,
    bytes: res.body.length,
    location: res.headers.get("location"),
    inSitemap: sitemapPaths.includes(path),
  };
  if (res.status === 200 && (res.headers.get("content-type") ?? "").includes("text/html"))
    Object.assign(rec, analyse(path, res.body));
  seen.set(path, rec);
}

// Crawl sitemap URLs, then any internal link targets not yet seen (one level of discovery per pass).
let frontier = queue;
for (let pass = 0; pass < 4 && frontier.length; pass++) {
  await pool(frontier, crawl);
  const next = new Set();
  for (const rec of seen.values())
    for (const l of rec?.internal ?? [])
      if (!seen.has(l.path) && !l.path.startsWith("/api/")) next.add(l.path);
  frontier = [...next];
}

const pages = [...seen.values()];
const html = pages.filter((p) => p.title !== undefined);
const titles = new Map();
const descs = new Map();
for (const p of pages) {
  if (p.status !== 200 && !(p.status >= 300 && p.status < 400)) err(p.path, `HTTP ${p.status}`);
  if (p.inSitemap && p.status !== 200) err(p.path, `sitemap URL returns ${p.status}`);
}
for (const p of html) {
  const indexable = !/noindex/i.test(p.robots ?? "");
  if (!indexable) {
    if (p.inSitemap) err(p.path, "noindex page listed in sitemap");
    continue;
  }
  if (p.canonical.length !== 1) err(p.path, `expected 1 canonical, found ${p.canonical.length}`);
  else {
    const c = new URL(p.canonical[0]);
    const expect = p.path.split("?")[0];
    if ((c.pathname.replace(/\/$/, "") || "/") !== expect)
      warn(p.path, `canonical points elsewhere: ${p.canonical[0]}`);
    if (c.origin !== CANONICAL_HOST) err(p.path, `canonical host ${c.origin}`);
  }
  if (!p.title) err(p.path, "missing title");
  if (!p.description) err(p.path, "missing meta description");
  if (p.h1.length !== 1) err(p.path, `expected 1 H1, found ${p.h1.length}`);
  if (p.ldErrors) err(p.path, `${p.ldErrors} invalid JSON-LD blocks`);
  if (p.keywordsMeta) warn(p.path, "meta keywords present");
  if (p.title.length > 65) warn(p.path, `title ${p.title.length} chars`);
  if ((p.description ?? "").length > 165)
    warn(p.path, `description ${(p.description ?? "").length} chars`);
  for (let i = 1; i < p.headingLevels.length; i++)
    if (p.headingLevels[i] > p.headingLevels[i - 1] + 1) {
      warn(p.path, `heading jumps h${p.headingLevels[i - 1]} -> h${p.headingLevels[i]}`);
      break;
    }
  if (p.inSitemap) {
    titles.set(p.title, [...(titles.get(p.title) ?? []), p.path]);
    descs.set(p.description, [...(descs.get(p.description) ?? []), p.path]);
  }
  for (const img of p.imgs) if (img.alt === null) err(p.path, `img without alt: ${img.src}`);
}
for (const [t, ps] of titles) if (ps.length > 1) err(ps.join(", "), `duplicate title "${t}"`);
for (const [d, ps] of descs) if (ps.length > 1) warn(ps.join(", "), `duplicate description`);

// Broken internal links
const broken = [];
for (const p of html)
  for (const l of p.internal) {
    const target = seen.get(l.path);
    if (target && target.status >= 400)
      broken.push({ from: p.path, to: l.path, text: l.text, status: target.status });
  }
for (const b of broken) err(b.from, `broken link -> ${b.to} (${b.status}) "${b.text}"`);

// Inbound link counts
const inbound = new Map();
for (const p of html)
  for (const to of new Set(p.internal.map((l) => l.path.split("?")[0])))
    inbound.set(to, (inbound.get(to) ?? 0) + 1);
const sitemapInbound = sitemapPaths.map((p) => [p, inbound.get(p) ?? 0]);
const orphans = sitemapInbound.filter(([, c]) => c === 0).map(([p]) => p);
for (const o of orphans) if (o !== "/") warn(o, "no internal links point to this sitemap URL");

// Images
let imageReport = null;
if (CHECK_IMAGES) {
  const srcs = new Set();
  for (const p of html)
    for (const i of p.imgs)
      if (i.src && !i.src.startsWith("data:")) srcs.add(new URL(i.src, BASE).toString());
  const list = [...srcs];
  const statuses = await pool(list, async (u) => [u, (await get(u, "HEAD")).status]);
  const bad = statuses.filter(([, s]) => s !== 200);
  bad.forEach(([u, s]) => err(u, `image returns ${s}`));
  imageReport = {
    checked: list.length,
    failed: bad.length,
    external: list.filter((u) => !u.startsWith(BASE)).length,
  };
}

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const summary = {
  base: BASE,
  crawledAt: new Date().toISOString(),
  sitemapUrls: sitemapPaths.length,
  sitemapLastmodCount: sitemapHasLastmodNow,
  crawled: pages.length,
  status: pages.reduce((acc, p) => ((acc[p.status] = (acc[p.status] ?? 0) + 1), acc), {}),
  htmlPages: html.length,
  avgBytes: Math.round(sum(html.map((p) => p.bytes)) / Math.max(1, html.length)),
  maxBytes: Math.max(0, ...html.map((p) => p.bytes)),
  brokenInternalLinks: broken.length,
  pagesWithLeq2Inbound: sitemapInbound.filter(([, c]) => c <= 2).length,
  orphanSitemapUrls: orphans.length,
  imgTotal: sum(html.map((p) => p.imgs.length)),
  imgsViaNextImage: sum(
    html.map((p) => p.imgs.filter((i) => i.src?.includes("/_next/image")).length),
  ),
  imgsUnsplash: sum(html.map((p) => p.imgs.filter((i) => i.src?.includes("unsplash.com")).length)),
  ogImageUnsplash: html.filter((p) => p.ogImage?.includes("unsplash.com")).length,
  keywordsMetaPages: html.filter((p) => p.keywordsMeta).length,
  titlesOver60: html.filter((p) => p.title.length > 60).length,
  descriptionsOver160: html.filter((p) => (p.description ?? "").length > 160).length,
  blogArticleOgType: [
    ...new Set(
      html
        .filter((p) => /^\/blog\/[^/]+$/.test(p.path) && !p.path.startsWith("/blog/page"))
        .map((p) => p.ogType),
    ),
  ],
  faqPages: html.filter((p) => p.ldTypes.includes("FAQPage")).length,
  localBusinessPages: html.filter((p) => p.ldTypes.includes("LocalBusiness")).length,
  images: imageReport,
  errors: errors.length,
  warnings: warnings.length,
};

if (args.out)
  writeFileSync(String(args.out), JSON.stringify({ summary, errors, warnings, pages }, null, 1));
console.log(JSON.stringify(summary, null, 2));
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  for (const e of errors.slice(0, 60)) console.log(`  ✗ ${e.path}: ${e.msg}`);
}
if (warnings.length && args.verbose)
  for (const w of warnings) console.log(`  ! ${w.path}: ${w.msg}`);
process.exit(errors.length ? 1 : 0);
