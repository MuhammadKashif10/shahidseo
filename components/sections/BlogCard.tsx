import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, ArrowRight } from "lucide-react";
import type { BlogSummary } from "@/data/blog";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  /** Card-level data only (never the full article). */
  post: BlogSummary;
  className?: string;
  featured?: boolean;
  /** Heading level for the card title, so cards fit the page's heading outline. */
  headingLevel?: "h2" | "h3";
  /** Mark the image as the page's LCP candidate (above the fold only). */
  priority?: boolean;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function BlogCard({
  post,
  className,
  featured = false,
  headingLevel = "h3",
  priority = false,
}: BlogCardProps) {
  const Heading = headingLevel;

  if (featured) {
    return (
      <article
        className={cn(
          "group relative grid overflow-hidden rounded-3xl border border-border bg-surface shadow-card transition duration-300 hover:shadow-soft lg:grid-cols-12",
          className,
        )}
      >
        <div className="relative h-64 min-h-[300px] w-full overflow-hidden sm:h-80 lg:col-span-7 lg:h-full">
          <Image
            src={post.coverImage}
            alt={post.coverImageAlt}
            fill
            sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw"
            priority={priority}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-full bg-primary-strong px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-card">
            Latest • {post.category}
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary-strong" aria-hidden="true" />
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary-strong" aria-hidden="true" />
                {post.readingTime}
              </span>
            </div>

            <Heading className="mt-4 text-2xl font-extrabold leading-tight text-ink transition group-hover:text-primary-strong sm:text-3xl">
              <Link
                href={`/blog/${post.slug}`}
                className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {post.title}
              </Link>
            </Heading>

            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {post.excerpt}
            </p>
          </div>

          <div className="mt-6 border-t border-border/70 pt-6">
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-strong transition group-hover:translate-x-1"
              aria-label={`Read the article: ${post.title}`}
            >
              Read the article <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card",
        className,
      )}
    >
      <div className="relative h-52 w-full overflow-hidden sm:h-56">
        <Image
          src={post.coverImage}
          alt={post.coverImageAlt}
          fill
          sizes="(min-width: 1280px) 384px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-surface/95 px-3 py-0.5 text-xs font-semibold text-ink shadow-card backdrop-blur">
          {post.category}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3 text-primary-strong" aria-hidden="true" />
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-primary-strong" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>

          <Heading className="mt-3 text-lg font-bold leading-snug text-ink transition group-hover:text-primary-strong">
            <Link
              href={`/blog/${post.slug}`}
              className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {post.title}
            </Link>
          </Heading>

          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>
      </div>
    </article>
  );
}
