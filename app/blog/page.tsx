import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blog } from "@/components/page-content/Blog";
import { getListingProps, listingMetadata } from "@/lib/blog-listing";

// ISR: daily fallback re-render. Scheduled posts go live just after midnight (Asia/Dubai) via
// the daily cron in vercel.json -> /api/revalidate, which revalidates the blog routes.
export const revalidate = 86400;

export const metadata: Metadata = listingMetadata(1);

export default function BlogIndexPage() {
  const props = getListingProps(1);
  if (!props) notFound();
  return <Blog {...props} />;
}
