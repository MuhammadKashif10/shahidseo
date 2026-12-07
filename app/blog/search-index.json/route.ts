import { getAllBlogPosts } from "@/data/blog";

// Same daily schedule as the blog pages, so scheduled posts appear in search
// only once they are published.
export const revalidate = 86400;

export function GET() {
  const index = getAllBlogPosts().map((p) => ({
    s: p.slug,
    t: p.title,
    e: p.excerpt,
    c: p.category,
    k: p.tags.join(" "),
  }));
  return Response.json(index, {
    headers: { "X-Robots-Tag": "noindex" },
  });
}
