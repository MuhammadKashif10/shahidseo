import type { NextConfig } from "next";

// 301 redirects for area slugs removed/renamed in the Phase 02 restructure.
// Renamed communities point to their new slug; permanently dropped communities
// point to the closest relevant area, or to the /areas index when there is no
// sensible 1:1 replacement. Keeps previously-indexed URLs out of 404s.
const areaRedirects = [
  // Renamed short slugs (redirect to full canonical community slug)
  { from: "/areas/jvc", to: "/areas/jumeirah-village-circle" },
  { from: "/areas/jvt", to: "/areas/jumeirah-village-triangle" },
  { from: "/areas/jlt", to: "/areas/jumeirah-lake-towers" },
  { from: "/areas/motor-city", to: "/areas/dubai-motor-city" },
  { from: "/areas/sports-city", to: "/areas/dubai-sports-city" },
  { from: "/areas/springs", to: "/areas/the-springs" },
  { from: "/areas/meadows", to: "/areas/the-meadows" },
];

/**
 * Security headers (TECH-07). The Content Security Policy is sent as
 * Report-Only first so it can be checked in the browser console on the live
 * site before it is enforced (see docs/seo/DEPLOYMENT-CHECKLIST.md). It allows
 * Google Analytics / Tag Manager, which load only when their env IDs are set.
 */
const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://www.googletagmanager.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  async redirects() {
    // statusCode 301 (rather than `permanent: true`, which emits 308) to match
    // the canonical "301 Moved Permanently" expected for retired SEO URLs.
    return areaRedirects.map(({ from, to }) => ({
      source: from,
      destination: to,
      statusCode: 301,
    }));
  },
};

export default nextConfig;
