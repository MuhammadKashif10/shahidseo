import { siteConfig, absoluteUrl } from "@/lib/seo";
import { BUSINESS } from "@/data/business";
import { DEFAULT_OG_IMAGE } from "@/data/site-images";
import { getPublicLicence } from "@/lib/licence";

/**
 * JSON-LD entity graph.
 *
 * One business entity with a stable absolute @id (SD-02). Area and service
 * pages describe a Service provided by that entity; they no longer declare
 * their own LocalBusiness. Only verified business facts from data/business.ts
 * are emitted, and empty values are left out.
 */
export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

type Crumb = { name: string; path: string };

const clean = <T extends Record<string, unknown>>(o: T): T =>
  Object.fromEntries(
    Object.entries(o).filter(
      ([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0),
    ),
  ) as T;

function toCanonicalUrl(path: string): string {
  if (!path || path === "/") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

const DUBAI = { "@type": "City", name: "Dubai", addressCountry: "AE" } as const;

function postalAddress() {
  const a = BUSINESS.address;
  return clean({
    "@type": "PostalAddress",
    // Street-level details are only emitted once the owner has verified them.
    streetAddress: a.verified ? a.streetAddress : undefined,
    addressLocality: a.verified ? a.locality : "Dubai",
    addressRegion: a.region,
    addressCountry: a.country,
  });
}

/** Compact reference used wherever the business appears as provider/publisher. */
export function organizationRef() {
  return {
    "@type": "HomeAndConstructionBusiness",
    "@id": ORG_ID,
    name: BUSINESS.name,
    url: siteConfig.url,
    telephone: BUSINESS.phone.e164,
  };
}

/** Full business entity. Output on the homepage, About and Contact pages. */
export function organizationSchema() {
  const licence = getPublicLicence();
  const sameAs = [...BUSINESS.sameAs];
  return clean({
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": ORG_ID,
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    // Legal entity and trade licence: only once the operating relationship is
    // confirmed and while the licence is current (lib/licence.ts).
    legalName: licence?.legalName,
    identifier: licence
      ? {
          "@type": "PropertyValue",
          propertyID: "Dubai Trade Licence Number",
          name: `Trade licence issued by ${licence.issuingAuthority}`,
          value: licence.tradeLicenceNumber,
        }
      : undefined,
    description:
      "Junk removal and clearance service in Dubai: furniture, appliances, garden waste, bulky items, offices and full house or villa clearances.",
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: absoluteUrl(BUSINESS.logo), width: 512, height: 512 },
    image: absoluteUrl(DEFAULT_OG_IMAGE.src),
    telephone: BUSINESS.phone.e164,
    address: postalAddress(),
    geo:
      BUSINESS.address.verified && BUSINESS.address.geo
        ? { "@type": "GeoCoordinates", ...BUSINESS.address.geo }
        : undefined,
    areaServed: DUBAI,
    openingHoursSpecification: BUSINESS.openingHours24x7
      ? [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ]
      : undefined,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.phone.e164,
      contactType: "customer service",
      areaServed: "AE",
    },
    currenciesAccepted: BUSINESS.currenciesAccepted,
    paymentAccepted: BUSINESS.paymentAccepted.join(", "),
    sameAs,
  });
}

/** Kept for existing imports. */
export const localBusinessSchema = organizationSchema;

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-AE",
  };
}

export function breadcrumbSchema(items: Crumb[]) {
  const canonicalUrl = toCanonicalUrl(items[items.length - 1]?.path || "/");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  };
}

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";

export function webPageSchema({
  title,
  description,
  path,
  breadcrumbs,
  type = "WebPage",
  dateModified,
  primaryImage,
}: {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: Crumb[];
  type?: Exclude<PageType, "FAQPage">;
  dateModified?: string;
  primaryImage?: string;
}) {
  const canonicalUrl = toCanonicalUrl(path);
  return clean({
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: type === "AboutPage" || type === "ContactPage" ? { "@id": ORG_ID } : undefined,
    breadcrumb: breadcrumbs ? { "@id": `${canonicalUrl}#breadcrumb` } : undefined,
    primaryImageOfPage: primaryImage
      ? { "@type": "ImageObject", url: absoluteUrl(primaryImage) }
      : undefined,
    dateModified,
    inLanguage: "en-AE",
  });
}

export function aboutPageSchema(breadcrumbs?: Crumb[]) {
  return webPageSchema({
    title: "About EcoHaul Dubai",
    description: "Who we are, what we collect and how we handle what we take away in Dubai.",
    path: "/about",
    breadcrumbs,
    type: "AboutPage",
  });
}

export function contactPageSchema(breadcrumbs?: Crumb[]) {
  return webPageSchema({
    title: "Contact EcoHaul Dubai",
    description: "Call or WhatsApp EcoHaul Dubai to book a junk collection.",
    path: "/contact",
    breadcrumbs,
    type: "ContactPage",
  });
}

export function collectionPageSchema({
  name,
  description,
  path,
  breadcrumbs,
}: {
  name: string;
  description: string;
  path: string;
  breadcrumbs?: Crumb[];
}) {
  return webPageSchema({ title: name, description, path, breadcrumbs, type: "CollectionPage" });
}

/** ItemList of links, used on hub pages (services, areas, blog listings). */
export function itemListSchema({
  name,
  path,
  items,
}: {
  name: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${toCanonicalUrl(path)}#itemlist`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: toCanonicalUrl(item.path),
    })),
  };
}

/** Service offered city-wide (service pages). */
export function serviceSchema({
  slug,
  name,
  serviceType,
  description,
  image,
}: {
  slug: string;
  name: string;
  serviceType: string;
  description: string;
  image?: string;
}) {
  const url = `${siteConfig.url}/services/${slug}`;
  return clean({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    image: image ? absoluteUrl(image) : undefined,
    provider: organizationRef(),
    areaServed: DUBAI,
  });
}

/** Service delivered in one community (area pages). */
export function areaServiceSchema({
  slug,
  areaName,
  description,
  services,
}: {
  slug: string;
  areaName: string;
  description: string;
  services: { name: string; slug: string }[];
}) {
  const url = `${siteConfig.url}/areas/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `Junk removal in ${areaName}`,
    serviceType: "Junk removal",
    description,
    url,
    provider: organizationRef(),
    areaServed: {
      "@type": "Place",
      name: `${areaName}, Dubai`,
      containedInPlace: DUBAI,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Services available in ${areaName}`,
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${siteConfig.url}/services/${s.slug}`,
        },
      })),
    },
  };
}

/**
 * FAQPage markup. Only used where every answer is rendered in the page HTML
 * (SD-01). Google limits FAQ rich results to authoritative health and
 * government sites, so this is descriptive markup, not a rich-result play.
 */
export function faqSchema(faqs: { q: string; a: string }[], path?: string) {
  return clean({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": path ? `${toCanonicalUrl(path)}#faq` : undefined,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
    })),
  });
}

/** Map a byline to a schema author: the business itself, another organisation, or a named person. */
function authorEntity(name: string, role?: string) {
  if (name === "EcoHaul Dubai Team" || name === BUSINESS.name) {
    return {
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: BUSINESS.name,
      url: siteConfig.url,
    };
  }
  if (/\b(agency|ltd|llc|company|team)\b/i.test(name)) {
    return { "@type": "Organization", name };
  }
  return clean({ "@type": "Person", name, jobTitle: role });
}

export function blogPostingSchema({
  title,
  description,
  path,
  image,
  datePublished,
  dateModified,
  authorName,
  authorRole,
  section,
  keywords,
  breadcrumbs,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorRole?: string;
  section?: string;
  keywords?: string[];
  breadcrumbs?: Crumb[];
}) {
  const canonicalUrl = toCanonicalUrl(path);
  return clean({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    headline: title,
    description,
    url: canonicalUrl,
    image: absoluteUrl(image ?? siteConfig.defaultImage),
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: authorEntity(authorName, authorRole),
    // Same type as the full entity so one @id never carries two types (SD-02).
    publisher: {
      "@type": "HomeAndConstructionBusiness",
      "@id": ORG_ID,
      name: BUSINESS.name,
      logo: { "@type": "ImageObject", url: absoluteUrl(BUSINESS.logo) },
    },
    mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
    isPartOf: { "@id": WEBSITE_ID },
    articleSection: section,
    keywords: keywords?.join(", "),
    breadcrumb: breadcrumbs ? { "@id": `${canonicalUrl}#breadcrumb` } : undefined,
    inLanguage: "en-AE",
  });
}

export const articleSchema = blogPostingSchema;
