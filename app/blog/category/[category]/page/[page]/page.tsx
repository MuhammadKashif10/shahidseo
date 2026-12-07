import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Blog } from "@/components/page-content/Blog";
import { CATEGORY_SLUGS, getCategoryBySlug } from "@/data/blog";
import { getListingProps, listingMetadata, totalPagesFor } from "@/lib/blog-listing";

export const revalidate = 86400;

type Props = { params: Promise<{ category: string; page: string }> };

const parsePage = (raw: string) => (/^\d+$/.test(raw) ? Number(raw) : NaN);

export function generateStaticParams() {
  return Object.entries(CATEGORY_SLUGS).flatMap(([name, slug]) =>
    Array.from({ length: Math.max(0, totalPagesFor(name as never) - 1) }, (_, i) => ({
      category: slug,
      page: String(i + 2),
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const category = getCategoryBySlug(p.category);
  const page = parsePage(p.page);
  return category && Number.isFinite(page) ? listingMetadata(page, category) : {};
}

export default async function BlogCategoryListingPage({ params }: Props) {
  const p = await params;
  const category = getCategoryBySlug(p.category);
  if (!category) notFound();
  const page = parsePage(p.page);
  if (page === 1) permanentRedirect(`/blog/category/${p.category}`);
  const props = getListingProps(page, category);
  if (!props) notFound();
  return <Blog {...props} />;
}
