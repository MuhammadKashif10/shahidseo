import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AREAS, getArea } from "@/data/areas";
import { AreaPageTemplate } from "@/components/templates/AreaPageTemplate";
import { createMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

/** Brand suffix only when the title stays within about 60 characters (ONP-01). */
function areaTitle(name: string) {
  const t = `Junk Removal ${name}, Dubai | EcoHaul`;
  return t.length <= 60 ? t : `Junk Removal ${name} | EcoHaul`;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);

  if (!area) {
    return createMetadata({
      title: "Area Not Found | EcoHaul Dubai",
      description: "The requested EcoHaul Dubai service area could not be found.",
      path: `/areas/${slug}`,
      noIndex: true,
    });
  }

  return createMetadata({
    title: areaTitle(area.name),
    description: area.metaDescription,
    path: `/areas/${area.slug}`,
    image: area.image,
  });
}

export default async function AreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);

  if (!area) {
    notFound();
  }

  return <AreaPageTemplate area={area} />;
}
