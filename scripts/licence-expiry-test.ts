/**
 * Licence expiry boundary test (Asia/Dubai, UTC+4, no DST).
 * Run: node --import ./scripts/lib/ts-alias-hooks.mjs scripts/licence-expiry-test.ts
 * Exits 1 if any case fails. The expiry date is read from data/business-internal.ts.
 */
import { getPublicLicence, isLicenceCurrent, daysUntilLicenceExpiry } from "@/lib/licence";
import { LICENCE_INTERNAL } from "@/data/business-internal";
import { BUSINESS } from "@/data/business";

const expiry = LICENCE_INTERNAL.expiryDate; // YYYY-MM-DD, last valid day
const dubaiMidnight = (d: string) => new Date(`${d}T00:00:00+04:00`).getTime();
const nextDay = new Date(Date.parse(`${expiry}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
const at = (ms: number) => new Date(ms);

const cases: Array<[string, Date, boolean]> = [
  ["issue-era sanity (2026-12-07 12:00 Dubai)", new Date("2026-12-07T12:00:00+04:00"), true],
  [`${expiry} 00:00:00 Dubai (start of last valid day)`, at(dubaiMidnight(expiry)), true],
  [`${expiry} 23:59:59 Dubai (end of last valid day)`, at(dubaiMidnight(nextDay) - 1000), true],
  [`${nextDay} 00:00:00 Dubai (first expired moment)`, at(dubaiMidnight(nextDay)), false],
  [
    `${nextDay} 03:59:59 Dubai = ${expiry} 23:59:59 UTC (UTC still on expiry day)`,
    at(dubaiMidnight(nextDay) + 4 * 3_600_000 - 1000),
    false,
  ],
  ["one year later", at(dubaiMidnight(nextDay) + 365 * 86_400_000), false],
];

let failed = 0;
if (!BUSINESS.legalEntity.operatingRelationshipConfirmed)
  console.log(
    "note: operatingRelationshipConfirmed is false, so getPublicLicence() is always null",
  );
for (const [label, when, expectCurrent] of cases) {
  const current = isLicenceCurrent(when);
  const shown = getPublicLicence(when) !== null;
  const expectShown = expectCurrent && BUSINESS.legalEntity.operatingRelationshipConfirmed;
  const ok = current === expectCurrent && shown === expectShown;
  if (!ok) failed++;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${label}: current=${current} shown=${shown} daysLeft=${daysUntilLicenceExpiry(when)}`,
  );
}
console.log(failed ? `${failed} failing case(s)` : `all ${cases.length} cases pass`);
process.exit(failed ? 1 : 0);
