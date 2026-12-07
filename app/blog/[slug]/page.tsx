import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllBlogPosts,
  getBlogPost,
  getRecentBlogPosts,
  getPostModified,
  toBlogSummary,
} from "@/data/blog";
import { BlogPageTemplate } from "@/components/templates/BlogPageTemplate";
import { createMetadata } from "@/lib/seo";

// ISR: daily fallback + daily /api/revalidate cron at Dubai midnight, so
// scheduled (future-dated) posts go live without a redeploy. dynamicParams
// stays true (default) so a slug not prebuilt at build time is rendered on
// demand once its publish date has passed.
export const revalidate = 86400;

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

/** Brand suffix only when the full title still fits in about 60 characters (ONP-01). */
function articleTitle(post: { title: string; seoTitle?: string }): string {
  const base = post.seoTitle ?? post.title;
  const withBrand = `${base} | EcoHaul Dubai`;
  return withBrand.length <= 60 ? withBrand : base;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return createMetadata({
      title: "Article Not Found | EcoHaul Dubai",
      description: "The requested EcoHaul Dubai blog article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return createMetadata({
    title: articleTitle(post),
    description: post.metaDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    image: { src: post.coverImage, alt: post.coverImageAlt },
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: getPostModified(post),
    section: post.category,
    tags: post.tags,
    authors: [post.author.name],
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <BlogPageTemplate
      post={post}
      recentPosts={getRecentBlogPosts(3, post.slug).map(toBlogSummary)}
    />
  );
}
