/**
 * INTERNAL administrative licence data. Never render these values, never put
 * them in metadata or structured data, and never import this file from a
 * client component ("use client") — only lib/licence.ts reads it, on the server.
 *
 * Source: Dubai trade licence supplied by the owner on 2026-12-07.
 * Do not extend the expiry date automatically: enter the renewed licence's
 * dates only after the renewed licence has been supplied and checked.
 */
export const LICENCE_INTERNAL = {
  /** Last day the licence is valid (YYYY-MM-DD, Asia/Dubai). */
  expiryDate: "2026-12-24",
  commercialRegistrationNumber: "1382735",
  dcciMembershipNumber: "313747",
} as const;
