import { BUSINESS } from "@/data/business";
import { LICENCE_INTERNAL } from "@/data/business-internal";
import { todayInDubai } from "@/lib/publish";

export type PublicLicence = {
  legalName: string;
  tradeLicenceNumber: string;
  issuingAuthority: string;
  issuingAuthorityShort: string;
  licenceIssueDate: string;
};

/** True while the licence is within its validity period (Asia/Dubai calendar date). */
export function isLicenceCurrent(now: Date = new Date()): boolean {
  return todayInDubai(now) <= LICENCE_INTERNAL.expiryDate;
}

/**
 * Public licence facts, or null when they must not be shown: the owner has not
 * yet confirmed that EcoHaul Dubai operates under this company, or the licence
 * has expired and no renewed details have been entered. Server-only: pages
 * that render it are regenerated at least daily (app/layout.tsx revalidate),
 * so the credentials disappear within a day of expiry without a deploy.
 */
export function getPublicLicence(now: Date = new Date()): PublicLicence | null {
  const e = BUSINESS.legalEntity;
  if (!e.operatingRelationshipConfirmed || !isLicenceCurrent(now)) return null;
  return {
    legalName: e.legalName,
    tradeLicenceNumber: e.tradeLicenceNumber,
    issuingAuthority: e.issuingAuthority,
    issuingAuthorityShort: e.issuingAuthorityShort,
    licenceIssueDate: e.licenceIssueDate,
  };
}

/** Days until expiry (negative once expired). Used by the build-time check. */
export function daysUntilLicenceExpiry(now: Date = new Date()): number {
  const today = Date.parse(`${todayInDubai(now)}T00:00:00Z`);
  const expiry = Date.parse(`${LICENCE_INTERNAL.expiryDate}T00:00:00Z`);
  return Math.round((expiry - today) / 86_400_000);
}
