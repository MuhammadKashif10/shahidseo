import Link from "next/link";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogPage, BlogPost } from "@/data/blog";
import { CATEGORY_SLUGS } from "@/data/blog";
import { collectionPageSchema, breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { Seo } from "@/components/Seo";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { BlogCard } from "@/components/sections/BlogCard";
import { CTASection } from "@/components/sections/CTASection";
import { BlogSearch } from "@/components/blog/BlogSearch";

type Category = BlogPost["category"];

export const CATEGORY_INTROS: Record<Category, string> = {
  Guides:
    "Practical how-to guides for getting rid of specific items in Dubai: what to prepare, which route suits each item and what a collection involves.",
  "Eco & Recycling":
    "Where things go after collection: recycling, donation and reuse routes for furniture, appliances, electronics and garden waste in Dubai.",
  "Moving & Clearance":
    "Planning a move, a tenancy handover or a full house or villa clearance in Dubai: checklists, timelines and what to clear first.",
  "Commercial & Office":
    "Clearing offices, shops, warehouses and other commercial spaces in Dubai, from relocations to lease-end handovers.",
};

/** Base path of a listing (all posts or one category). */
export const listingBase = (category?: Category) =>
  category ? `/blog/category/${CATEGORY_SLUGS[category]}` : "/blog";

export const listingPath = (page: number, category?: Category) =>
  page <= 1 ? listingBase(category) : `${listingBase(category)}/page/${page}`;

function Pagination({
  page,
  totalPages,
  category,
}: {
  page: number;
  totalPages: number;
  category?: Category;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav aria-label="Blog pages" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link
          href={listingPath(page - 1, category)}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-muted"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Newer
        </Link>
      ) : null}
      {pages.map((n) =>
        n === page ? (
          <span
            key={n}
            aria-current="page"
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-full bg-primary-strong px-3 text-sm font-bold text-white"
          >
            {n}
          </span>
        ) : (
          <Link
            key={n}
            href={listingPath(n, category)}
            aria-label={`Page ${n}`}
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-border bg-surface px-3 text-sm font-semibold text-ink hover:bg-muted"
          >
            {n}
          </Link>
        ),
      )}
      {page < totalPages ? (
        <Link
          href={listingPath(page + 1, category)}
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-muted"
        >
          Older <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </nav>
  );
}

/**
 * Server-rendered blog listing (PERF-01, PERF-02). Only card-level summaries
 * are rendered; pagination and categories are plain crawlable links, and
 * search is a small island that loads its index on first use.
 */
export function Blog({
  data,
  category,
  categoryCounts,
  totalAll,
}: {
  data: BlogPage;
  category?: Category;
  categoryCounts: { category: Category; count: number }[];
  totalAll: number;
}) {
  const { posts, page, totalPages, totalPosts } = data;
  const path = listingPath(page, category);
  const title = category ? `${category} articles` : "Junk removal guides for Dubai";
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    ...(category ? [{ name: category, path: listingBase(category) }] : []),
    ...(page > 1 ? [{ name: `Page ${page}`, path }] : []),
  ];
  const crumbItems = breadcrumbs.map((b, i) => ({
    label: b.name,
    href: i < breadcrumbs.length - 1 ? b.path : undefined,
  }));

  const showFeatured = !category && page === 1 && posts.length > 0;
  const featured = showFeatured ? posts[0] : undefined;
  const gridPosts = showFeatured ? posts.slice(1) : posts;

  return (
    <>
      <Seo
        jsonLd={[
          collectionPageSchema({
            name: page > 1 ? `${title} (page ${page})` : title,
            description: category
              ? CATEGORY_INTROS[category]
              : "Guides to junk removal, recycling and clearances in Dubai.",
            path,
            breadcrumbs,
          }),
          breadcrumbSchema(breadcrumbs),
          itemListSchema({
            name: title,
            path,
            items: posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })),
          }),
        ]}
      />

      <div className="pt-6">
        <Container>
          <Breadcrumbs items={crumbItems} />
        </Container>
      </div>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1 text-xs font-semibold text-accent-foreground">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> EcoHaul Dubai blog
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              {title}
              {page > 1 ? <span className="text-muted-foreground"> · page {page}</span> : null}
            </h1>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              {category
                ? CATEGORY_INTROS[category]
                : "Practical guides to getting rid of furniture, appliances, garden waste and clutter in Dubai: preparation, costs, recycling and donation routes, and what to expect on collection day."}
            </p>
          </div>

          <div className="mt-10 space-y-5">
            <BlogSearch />

            <nav aria-label="Blog categories" className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                href="/blog"
                aria-current={!category ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  !category
                    ? "bg-primary-strong text-white"
                    : "border border-border bg-surface text-ink hover:bg-muted"
                }`}
              >
                All articles ({totalAll})
              </Link>
              {categoryCounts.map(({ category: cat, count }) => (
                <Link
                  key={cat}
                  href={listingBase(cat)}
                  aria-current={category === cat ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    category === cat
                      ? "bg-primary-strong text-white"
                      : "border border-border bg-surface text-ink hover:bg-muted"
                  }`}
                >
                  {cat} ({count})
                </Link>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      {featured && (
        <section className="pb-12" aria-label="Latest article">
          <Container>
            <BlogCard post={featured} featured headingLevel="h2" priority />
          </Container>
        </section>
      )}

      <section className="pb-20" aria-labelledby="listing-heading">
        <Container>
          <div className="flex items-center justify-between border-b border-border/70 pb-4">
            <h2 id="listing-heading" className="text-xl font-bold text-ink sm:text-2xl">
              {showFeatured ? "More articles" : "Articles"}
            </h2>
            <span className="text-xs font-medium text-muted-foreground">
              Page {page} of {totalPages} · {totalPosts} articles
            </span>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post, i) => (
              <BlogCard key={post.slug} post={post} priority={!showFeatured && i === 0} />
            ))}
          </div>

          <Pagination page={page} totalPages={totalPages} category={category} />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
