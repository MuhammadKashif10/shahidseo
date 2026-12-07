import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Blog } from "@/components/page-content/Blog";
import { getListingProps, listingMetadata, totalPagesFor } from "@/lib/blog-listing";

export const revalidate = 86400;

type Props = { params: Promise<{ page: string }> };

const parsePage = (raw: string) => (/^\d+$/.test(raw) ? Number(raw) : NaN);

export function generateStaticParams() {
  return Array.from({ length: Math.max(0, totalPagesFor() - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).page);
  return listingMetadata(Number.isFinite(page) ? page : 1);
}

export default async function BlogListingPage({ params }: Props) {
  const page = parsePage((await params).page);
  if (page === 1) permanentRedirect("/blog");
  const props = getListingProps(page);
  if (!props) notFound();
  return <Blog {...props} />;
}
