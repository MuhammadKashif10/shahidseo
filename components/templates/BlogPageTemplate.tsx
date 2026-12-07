import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowLeft, ArrowRight, Sparkles, MapPin, Wrench, BookOpen } from "lucide-react";
import type { BlogPost, BlogSummary } from "@/data/blog";
import { getSummariesBySlugs, getPostModified, CATEGORY_SLUGS } from "@/data/blog";
import { getClusterForPost } from "@/data/blog-clusters";
import { SERVICES } from "@/data/services";
import { AREAS } from "@/data/areas";
import { blogPostingSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { Seo } from "@/components/Seo";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { BlogCard } from "@/components/sections/BlogCard";
import { CTASection } from "@/components/sections/CTASection";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { absoluteUrl } from "@/lib/seo";

interface BlogPageTemplateProps {
  post: BlogPost;
  /** Published-only related posts (card data only), computed on the server. */
  recentPosts: BlogSummary[];
}

function RichParagraph({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);

  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!match) return part;

        const [, label, href] = match;
        const external = href.startsWith("http");
        return (
          <Link
            key={`${href}-${index}`}
            href={href}
            className="font-medium text-primary-strong underline decoration-primary/40 underline-offset-2 hover:decoration-primary-strong"
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function BlogPageTemplate({ post, recentPosts }: BlogPageTemplateProps) {
  const path = `/blog/${post.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.category, path: `/blog/category/${CATEGORY_SLUGS[post.category]}` },
    { name: post.title, path },
  ];
  const modified = getPostModified(post);
  const description = post.metaDescription ?? post.excerpt;

  const relatedServicesData = SERVICES.filter((s) => post.relatedServices?.includes(s.slug));
  const relatedAreasData = AREAS.filter((a) => post.relatedAreas?.includes(a.slug));

  // Topic cluster (KW-02): pillar + siblings with distinct-angle anchors.
  const cluster = getClusterForPost(post.slug);
  const clusterLinks = cluster
    ? [cluster.pillar, ...cluster.members]
        .filter((m) => m.slug !== post.slug)
        .map((m) => ({ ...m, isPillar: m.slug === cluster.pillar.slug }))
    : [];
  const publishedClusterSlugs = new Set(
    getSummariesBySlugs(clusterLinks.map((m) => m.slug)).map((s) => s.slug),
  );
  const clusterService = cluster?.service
    ? SERVICES.find((s) => s.slug === cluster.service)
    : undefined;

  return (
    <>
      <Seo
        jsonLd={[
          blogPostingSchema({
            title: post.title,
            description,
            path,
            image: post.coverImage,
            datePublished: post.publishedAt,
            dateModified: modified,
            authorName: post.author.name,
            authorRole: post.author.role,
            section: post.category,
            keywords: post.tags,
            breadcrumbs,
          }),
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            title: post.title,
            description,
            path,
            breadcrumbs,
            dateModified: modified,
            primaryImage: post.coverImage,
          }),
        ]}
      />

      <div className="pt-6">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.category, href: `/blog/category/${CATEGORY_SLUGS[post.category]}` },
              { label: post.title },
            ]}
          />
        </Container>
      </div>

      <article className="py-10 sm:py-14">
        <Container className="max-w-4xl">
          <header className="text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <Link
                href={`/blog/category/${CATEGORY_SLUGS[post.category]}`}
                className="inline-flex items-center rounded-full bg-primary-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground hover:underline"
              >
                {post.category}
              </Link>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary-strong" aria-hidden="true" />
                {post.readingTime}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border/70 py-4">
              <div className="text-left text-xs text-muted-foreground">
                <div className="text-sm font-bold text-ink">
                  By {post.author.name}
                  {post.author.role ? (
                    <span className="font-normal text-muted-foreground"> · {post.author.role}</span>
                  ) : null}
                </div>
                <div className="mt-0.5">
                  Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  {post.updatedAt && post.updatedAt !== post.publishedAt ? (
                    <>
                      {" "}
                      · Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                    </>
                  ) : null}
                </div>
              </div>

              <ShareButtons url={absoluteUrl(path)} title={post.title} />
            </div>
          </header>

          {/* LCP image: eager + high priority, never lazy-loaded (PERF-03). */}
          <div className="mt-8 overflow-hidden rounded-3xl shadow-card">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1024px) 832px, 100vw"
              className="h-auto max-h-[500px] w-full object-cover"
            />
          </div>

          {post.takeaways && post.takeaways.length > 0 && (
            <div className="mt-10 rounded-2xl border border-primary/20 bg-primary-soft/50 p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary-strong">
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Key takeaways
              </h2>
              <ul className="mt-4 space-y-2.5">
                {post.takeaways.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="prose prose-lg mt-10 max-w-none space-y-8 text-ink">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {section.heading}
                  </h2>
                )}
                {section.content.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base leading-relaxed text-muted-foreground sm:text-lg"
                  >
                    <RichParagraph text={p} />
                  </p>
                ))}

                {section.image && (
                  <div className="my-6 overflow-hidden rounded-2xl shadow-soft">
                    <Image
                      src={section.image.src}
                      alt={section.image.alt}
                      width={1200}
                      height={800}
                      sizes="(min-width: 1024px) 832px, 100vw"
                      className="h-auto max-h-[450px] w-full object-cover"
                    />
                  </div>
                )}

                {section.callout && (
                  <div className="rounded-xl border-l-4 border-primary bg-surface-muted p-5 shadow-soft">
                    <div className="text-sm font-bold text-ink">{section.callout.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">{section.callout.text}</div>
                  </div>
                )}

                {section.listItems && section.listItems.length > 0 && (
                  <ul className="space-y-2 rounded-xl bg-surface-muted p-6">
                    {section.listItems.map((li, liIdx) => (
                      <li
                        key={liIdx}
                        className="flex items-start gap-2 text-sm text-ink sm:text-base"
                      >
                        <span className="font-bold text-primary-strong" aria-hidden="true">
                          •
                        </span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-border/70 pt-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Topics:
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {cluster && clusterLinks.some((m) => publishedClusterSlugs.has(m.slug)) && (
            <nav
              aria-labelledby="cluster-heading"
              className="mt-12 rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8"
            >
              <h2
                id="cluster-heading"
                className="flex items-center gap-2 text-lg font-bold text-ink sm:text-xl"
              >
                <BookOpen className="h-5 w-5 text-primary-strong" aria-hidden="true" /> More on{" "}
                {cluster.name.toLowerCase()}
              </h2>
              <ul className="mt-4 space-y-2">
                {clusterLinks
                  .filter((m) => publishedClusterSlugs.has(m.slug))
                  .map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/blog/${m.slug}`}
                        className="inline-flex items-start gap-2 text-sm font-medium text-primary-strong hover:underline sm:text-base"
                      >
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {m.angle}
                          {m.isPillar ? (
                            <span className="ml-1 text-xs font-semibold text-muted-foreground">
                              (main guide)
                            </span>
                          ) : null}
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
              {clusterService && (
                <p className="mt-4 border-t border-border/70 pt-4 text-sm text-muted-foreground">
                  Ready to book?{" "}
                  <Link
                    href={`/services/${clusterService.slug}`}
                    className="font-semibold text-primary-strong hover:underline"
                  >
                    {clusterService.title}
                  </Link>
                </p>
              )}
            </nav>
          )}

          {(relatedServicesData.length > 0 || relatedAreasData.length > 0) && (
            <div className="mt-12 space-y-6 rounded-3xl border border-border bg-surface-muted p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink sm:text-xl">Related services and areas</h2>

              {relatedServicesData.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-strong">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" /> Services
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {relatedServicesData.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="group flex items-center justify-between rounded-xl border border-border bg-surface p-3.5 transition hover:border-primary hover:shadow-soft"
                      >
                        <span className="text-sm font-semibold text-ink group-hover:text-primary-strong">
                          {s.title}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary-strong"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {relatedAreasData.length > 0 && (
                <div className="border-t border-border/70 pt-4">
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-strong">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Areas
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {relatedAreasData.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/areas/${a.slug}`}
                        className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-primary hover:text-primary-strong"
                      >
                        Junk removal in {a.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 text-center sm:text-left">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-strong hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all articles
            </Link>
          </div>
        </Container>
      </article>

      {recentPosts.length > 0 && (
        <section
          className="border-t border-border bg-surface-muted py-16"
          aria-labelledby="more-heading"
        >
          <Container>
            <div className="flex items-end justify-between">
              <h2 id="more-heading" className="text-2xl font-extrabold text-ink sm:text-3xl">
                Latest from the blog
              </h2>
              <Link
                href="/blog"
                className="hidden items-center gap-1 text-sm font-semibold text-primary-strong hover:underline sm:inline-flex"
              >
                View all articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection />
    </>
  );
}
