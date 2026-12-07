import { SERVICES } from "@/data/services";
import { BUSINESS } from "@/data/business";
import { BLOG_CLUSTERS } from "@/data/blog-clusters";
import { getSummariesBySlugs } from "@/data/blog";
import { siteConfig } from "@/lib/seo";

export const revalidate = 86400;

/**
 * llms.txt (optional, AEO-02): a plain-text map of the site's key pages for
 * AI assistants. Google Search does not use it; it is generated from the same
 * data as the pages, so it cannot drift from them.
 */
export function GET() {
  const u = (p: string) => `${siteConfig.url}${p}`;
  const guides = getSummariesBySlugs(BLOG_CLUSTERS.map((c) => c.pillar.slug));
  const body = [
    `# ${BUSINESS.name}`,
    "",
    `> Junk removal and clearance service in Dubai, UAE. Collects furniture, appliances, garden waste, bulky items and general junk, and clears apartments, villas and offices. Bookings by phone or WhatsApp on ${BUSINESS.phone.display} (${BUSINESS.phone.e164}). Prices are quoted from photos and confirmed before loading.`,
    "",
    "## Services",
    ...SERVICES.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.description}`),
    "",
    "## Key pages",
    `- [Areas covered in Dubai](${u("/areas")}): community pages with local access notes`,
    `- [FAQ](${u("/faq")}): booking, pricing, accepted items, payment`,
    `- [Contact](${u("/contact")}): phone and WhatsApp`,
    `- [About](${u("/about")})`,
    "",
    "## Guides",
    ...guides.map((g) => `- [${g.title}](${u(`/blog/${g.slug}`)}): ${g.excerpt}`),
    `- [All guides](${u("/blog")})`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
