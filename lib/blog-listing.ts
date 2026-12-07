import type { Metadata } from "next";
import { BLOG_CATEGORIES, getAllBlogPosts, getBlogPage, type BlogPost } from "@/data/blog";
import { createMetadata } from "@/lib/seo";
import { CATEGORY_INTROS, listingPath } from "@/components/page-content/Blog";

type Category = BlogPost["category"];

export function getListingProps(page: number, category?: Category) {
  const data = getBlogPage(page, category);
  if (!data) return null;
  const all = getAllBlogPosts();
  return {
    data,
    category,
    totalAll: all.length,
    categoryCounts: BLOG_CATEGORIES.map((c) => ({
      category: c,
      count: all.filter((p) => p.category === c).length,
    })),
  };
}

/** Each listing page is self-canonical (PERF-02); page 2+ gets a distinct title. */
export function listingMetadata(page: number, category?: Category): Metadata {
  const base = category
    ? `${category} Articles | EcoHaul Dubai Blog`
    : "Junk Removal Guides for Dubai | EcoHaul Dubai Blog";
  const description = category
    ? CATEGORY_INTROS[category]
    : "Guides to junk removal in Dubai: preparing for a collection, costs, recycling and donation routes, moving-out clearances and office clear-outs.";
  return createMetadata({
    title:
      page > 1
        ? `${base.replace(" | EcoHaul Dubai Blog", "")} – Page ${page} | EcoHaul Dubai`
        : base,
    description: page > 1 ? `Page ${page}. ${description}` : description,
    path: listingPath(page, category),
  });
}

export function totalPagesFor(category?: Category) {
  return getBlogPage(1, category)?.totalPages ?? 1;
}
