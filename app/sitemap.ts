import type { MetadataRoute } from "next";
import { AREAS } from "@/data/areas";
import { SERVICES } from "@/data/services";
import {
  BLOG_CATEGORIES,
  CATEGORY_SLUGS,
  BLOG_PAGE_SIZE,
  getAllBlogPosts,
  getPostModified,
} from "@/data/blog";
import { siteConfig, absoluteUrl } from "@/lib/seo";

// ISR: daily fallback regeneration; the daily cron (/api/revalidate) refreshes it at Dubai midnight.
export const revalidate = 86400;

/**
 * Sitemap (TECH-03). lastmod is the date of the last genuine content change of
 * each URL, never the build time. priority and changefreq are omitted because
 * Google ignores them. Image entries list each page's main local image.
 */

/** Date the static pages (about, contact, faq, hubs) were last rewritten. */
const STATIC_PAGES_UPDATED = "2026-12-07";

const maxDate = (...dates: (string | undefined)[]) =>
  dates
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1) ?? STATIC_PAGES_UPDATED;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllBlogPosts();
  const latestPost = maxDate(...posts.map(getPostModified));
  const url = (path: string) => (path === "/" ? siteConfig.url : `${siteConfig.url}${path}`);

  const entries: MetadataRoute.Sitemap = [
    // The homepage lists the latest articles, so it changes when a post is published.
    { url: url("/"), lastModified: maxDate(STATIC_PAGES_UPDATED, latestPost) },
    { url: url("/services"), lastModified: maxDate(...SERVICES.map((s) => s.updatedAt)) },
    { url: url("/areas"), lastModified: maxDate(...AREAS.map((a) => a.updatedAt)) },
    { url: url("/blog"), lastModified: latestPost },
    { url: url("/about"), lastModified: STATIC_PAGES_UPDATED },
    { url: url("/contact"), lastModified: STATIC_PAGES_UPDATED },
    { url: url("/faq"), lastModified: STATIC_PAGES_UPDATED },
  ];

  for (const s of SERVICES) {
    entries.push({
      url: url(`/services/${s.slug}`),
      lastModified: s.updatedAt,
      images: [absoluteUrl(s.heroImage.src)],
    });
  }

  for (const a of AREAS) {
    entries.push({
      url: url(`/areas/${a.slug}`),
      lastModified: a.updatedAt,
      images: [absoluteUrl(a.image.src)],
    });
  }

  // Paginated listings (self-canonical, crawlable): /blog/page/N and category pages.
  const listing = (base: string, list: typeof posts) => {
    const pages = Math.max(1, Math.ceil(list.length / BLOG_PAGE_SIZE));
    for (let n = 1; n <= pages; n++) {
      if (base === "/blog" && n === 1) continue; // already listed above
      const slice = list.slice((n - 1) * BLOG_PAGE_SIZE, n * BLOG_PAGE_SIZE);
      entries.push({
        url: url(n === 1 ? base : `${base}/page/${n}`),
        lastModified: maxDate(...slice.map(getPostModified)),
      });
    }
  };
  listing("/blog", posts);
  for (const c of BLOG_CATEGORIES) {
    listing(
      `/blog/category/${CATEGORY_SLUGS[c]}`,
      posts.filter((p) => p.category === c),
    );
  }

  for (const p of posts) {
    entries.push({
      url: url(`/blog/${p.slug}`),
      lastModified: getPostModified(p),
      images: [absoluteUrl(p.coverImage)],
    });
  }

  return entries;
}
