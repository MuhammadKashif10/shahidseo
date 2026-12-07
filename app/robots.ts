import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo";

// Only the API routes are kept out of the crawl. /_next/ must stay crawlable:
// it serves the CSS and JS Google needs to render pages and the /_next/image
// endpoint that delivers almost every image on the site (TECH-01).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
