/**
 * Editorial content for a community (area) page. Each area page is written
 * individually: facts are limited to well-documented characteristics of the
 * community (location, master developer, property types, general layout), and
 * building or community rules are phrased as things to confirm with the
 * relevant management rather than stated as regulations.
 */
export type AreaFaq = { q: string; a: string };

export type AreaContent = {
  slug: string;
  /** Display name, e.g. "Jumeirah Lake Towers (JLT)". */
  name: string;
  type: "Residential" | "Commercial" | "Mixed";
  /** Broad part of Dubai, used to group the /areas index, e.g. "New Dubai". */
  region: string;
  /** 120–160 character meta description, unique to this area. */
  metaDescription: string;
  /** One sentence (max ~110 characters) for area cards. */
  shortBlurb: string;
  /** Answer-first summary, 40–70 words. */
  summary: string;
  /** Two short paragraphs about the community and what clearance involves there. */
  overview: string[];
  /** 2–4 items describing the property types found in the community. */
  propertyTypes: string[];
  /** 3–5 practical logistics points (access, lifts, parking, gates, permits to confirm). */
  accessNotes: string[];
  /** Three short factual chips, e.g. "High-rise towers". */
  highlights: string[];
  /** 4–6 service slugs, most relevant first. */
  services: string[];
  /** 2–4 blog slugs that genuinely help residents of this area. */
  guides: string[];
  /** 3–5 nearby area slugs. */
  nearby: string[];
  /** Three questions specific to this community. */
  faqs: AreaFaq[];
};
