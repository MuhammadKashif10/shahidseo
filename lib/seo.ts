import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";
import { DEFAULT_OG_IMAGE } from "@/data/site-images";

export const siteConfig = {
  name: BUSINESS.name,
  shortName: "EcoHaul",
  url: BUSINESS.url,
  defaultTitle: "Junk Removal Dubai | Same-Day Pickup & Disposal | EcoHaul",
  defaultDescription:
    "Junk removal across Dubai for furniture, appliances, garden waste, offices and full house or villa clearances. Call or WhatsApp 055 154 7371 for a quote.",
  defaultImage: DEFAULT_OG_IMAGE.src,
  locale: "en_AE",
  themeColor: "#1f9d4d",
};

export type SeoImage = { src: string; width?: number; height?: number; alt?: string };

export type SeoInput = {
  title: string;
  description: string;
  path: string;
  /** Local path or absolute URL. Pass dimensions only when they are known to be exact. */
  image?: string | SeoImage;
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  /** Author names for article:author (organisations or real people only). */
  authors?: string[];
};

/** Absolute URL on the canonical host for a local path or pass-through for absolute URLs. */
export function absoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, siteConfig.url).toString();
}

/** Local blog and site images are all exported at 1200×800 (verified when they were added). */
function knownDimensions(src: string): { width: number; height: number } | null {
  if (src === DEFAULT_OG_IMAGE.src)
    return { width: DEFAULT_OG_IMAGE.width, height: DEFAULT_OG_IMAGE.height };
  if (
    /^\/images\/(blog|site)\/[^/]+\.webp$/.test(src) &&
    !/-(wide|square|portrait)\.webp$/.test(src)
  ) {
    return { width: 1200, height: 800 };
  }
  return null;
}

export function createMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
  section,
  tags,
  authors,
}: SeoInput): Metadata {
  const url = new URL(path, siteConfig.url);
  const img: SeoImage = typeof image === "string" ? { src: image } : (image ?? DEFAULT_OG_IMAGE);
  const dims =
    img.width && img.height ? { width: img.width, height: img.height } : knownDimensions(img.src);
  const ogImage = {
    url: absoluteUrl(img.src),
    ...(dims ?? {}),
    alt: img.alt ?? title,
  };

  return {
    title,
    description,
    alternates: {
      canonical: url.pathname === "/" ? "/" : url.pathname,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: url.toString(),
      siteName: siteConfig.name,
      images: [ogImage],
      locale: siteConfig.locale,
      ...(type === "article"
        ? {
            type: "article",
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors,
            section,
            tags,
          }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
