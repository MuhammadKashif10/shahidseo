import { getIndexNowKey } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

/** Serves the IndexNow key so engines can verify ownership; 404 when not configured. */
export function GET() {
  const key = getIndexNowKey();
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
