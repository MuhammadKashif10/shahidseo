/**
 * Single source of truth for business identity (NAP, profiles, credentials).
 *
 * Every visible mention, the JSON-LD entity graph and llms.txt read from here,
 * so name, address and phone stay consistent everywhere (LOC-02).
 *
 * RULES
 * - Only enter information the owner has confirmed. Leave a field `null` or an
 *   empty array until it is verified; components and schema skip empty values.
 * - Never add reviews, credentials, team members or achievements that cannot
 *   be evidenced. See docs/seo/OWNER-VERIFICATION-REQUIRED.md for the list of
 *   open questions.
 */

export const BUSINESS = {
  name: "EcoHaul Dubai",
  /** Kept as shown on the site; the domain name differs by design. */
  alternateName: "EcoHaul Dubai Junk Removal",
  url: "https://www.getjunkremovalsdubai.com",
  logo: "/icons/icon-512.png",

  phone: {
    raw: "0551547371",
    intl: "971551547371",
    display: "055 154 7371",
    e164: "+971551547371",
  },
  whatsapp: {
    intl: "971551547371",
    display: "+971 55 154 7371",
  },

  /**
   * Office address previously shown on the site. It is not confirmed (the
   * trade licence details supplied do not include it), so it is NOT displayed
   * and NOT emitted in structured data while `verified` is false.
   */
  address: {
    display: "The Opus by Omniyat, Level 12, Business Bay, Dubai",
    streetAddress: "The Opus by Omniyat, Level 12",
    locality: "Business Bay",
    region: "Dubai",
    country: "AE",
    /** Do not add a postal code: the UAE does not use them. */
    geo: null as { latitude: number; longitude: number } | null,
    verified: false,
  },

  /** As displayed on the site. Confirm with the owner (see verification doc). */
  hours: "24/7 across Dubai",
  openingHours24x7: true,

  /**
   * Registered legal entity from the Dubai trade licence (public facts only).
   * Internal administrative data (expiry, CR and DCCI numbers) lives in
   * data/business-internal.ts and is never rendered.
   *
   * `operatingRelationshipConfirmed` must be set to true by the owner once it is
   * confirmed that the EcoHaul Dubai brand is operated under this company. Until
   * then, the legal name and licence are not shown on the site or in schema.
   * Public display also stops automatically when the licence expires
   * (lib/licence.ts) unless renewed details are entered.
   */
  legalEntity: {
    legalName: "Muhammad Sharif Ramzan Transport L.L.C",
    legalForm: "Limited Liability Company (LLC)",
    tradeLicenceNumber: "822242",
    issuingAuthority: "Dubai Department of Economy and Tourism",
    issuingAuthorityShort: "DET",
    /** Licence issue date as printed on the licence (YYYY-MM-DD). */
    licenceIssueDate: "2018-12-25",
    operatingRelationshipConfirmed: true as boolean,
  },

  /** Verified social or directory profiles (full URLs). */
  sameAs: [] as string[],

  /** Only payment methods the business confirms. */
  paymentAccepted: ["Cash", "Credit Card", "Bank Transfer"],
  currenciesAccepted: "AED",
} as const;

export const telHref = `tel:${BUSINESS.phone.raw}`;
export const waHref = `https://wa.me/${BUSINESS.whatsapp.intl}`;

/** Pre-filled WhatsApp link, e.g. for a service or area page. */
export function waHrefWithText(text: string): string {
  return `${waHref}?text=${encodeURIComponent(text)}`;
}
