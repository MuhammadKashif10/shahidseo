import { revalidatePath } from "next/cache";
import { getAllBlogPosts } from "@/data/blog";
import { todayInDubai } from "@/lib/publish";
import { submitToIndexNow } from "@/lib/indexnow";

// Daily on-demand revalidation, called by the Vercel cron in vercel.json shortly
// after midnight Asia/Dubai (20:05 UTC). It refreshes only the routes that list
// or render blog posts, so posts scheduled for the new day go live on time, and
// it marks every page under the root layout stale so date-dependent content (the
// footer/About/Contact licence details, hidden after the licence expiry date in
// lib/licence.ts) updates at the start of each Dubai day. Pages regenerate lazily
// on their next request, so this costs at most one regeneration per visited page
// per day — the same as the 24h time-based ISR.
//
// Requires the CRON_SECRET env var in Vercel: the cron sends it as
// "Authorization: Bearer <CRON_SECRET>". Without it the route refuses every
// call, and the 24h ISR fallback still publishes scheduled posts within a day.
export const dynamic = "force-dynamic";

// [path, type]. "layout" on / covers every page (home, services, areas, blog
// articles, paginated listings, category pages and the search index).
const PATHS: Array<[string, ("page" | "layout")?]> = [["/", "layout"], ["/sitemap.xml"]];

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  for (const [path, type] of PATHS) revalidatePath(path, type);

  // Notify IndexNow about articles that went live today (no-op without INDEXNOW_KEY).
  const today = todayInDubai();
  const newPosts = getAllBlogPosts().filter((p) => p.publishedAt === today);
  const indexNow = await submitToIndexNow(
    newPosts.length > 0 ? [...newPosts.map((p) => `/blog/${p.slug}`), "/blog", "/sitemap.xml"] : [],
  );

  return Response.json({
    revalidated: PATHS.map(([p]) => p),
    published: newPosts.map((p) => p.slug),
    indexNow,
    now: Date.now(),
  });
}
