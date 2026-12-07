import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blog } from "@/components/page-content/Blog";
import { CATEGORY_SLUGS, getCategoryBySlug } from "@/data/blog";
import { getListingProps, listingMetadata } from "@/lib/blog-listing";

export const revalidate = 86400;
export const dynamicParams = false;

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return Object.values(CATEGORY_SLUGS).map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategoryBySlug((await params).category);
  return category ? listingMetadata(1, category) : {};
}

export default async function BlogCategoryPage({ params }: Props) {
  const category = getCategoryBySlug((await params).category);
  if (!category) notFound();
  const props = getListingProps(1, category);
  if (!props) notFound();
  return <Blog {...props} />;
}
