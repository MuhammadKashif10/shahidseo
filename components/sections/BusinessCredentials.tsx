import { getPublicLicence } from "@/lib/licence";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * Registered business details from the Dubai trade licence. Renders nothing
 * until the owner confirms the operating relationship, and nothing after the
 * licence expiry date (see lib/licence.ts). Server component: no client JS.
 *
 * - footer:  compact, site-wide (the only place on service/area pages)
 * - contact: compact verification block
 * - about:   full "Business credentials" section with the issue date
 */
export function BusinessCredentials({ variant }: { variant: "footer" | "contact" | "about" }) {
  const licence = getPublicLicence();
  if (!licence) return null;

  if (variant === "footer") {
    return (
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {licence.legalName} · Dubai Trade Licence No. {licence.tradeLicenceNumber} · Licensed by{" "}
        {licence.issuingAuthority}
      </p>
    );
  }

  if (variant === "contact") {
    return (
      <div className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Registered business
        </h2>
        <p className="mt-2 text-ink">{licence.legalName}</p>
        <p>Dubai Trade Licence No. {licence.tradeLicenceNumber}</p>
      </div>
    );
  }

  return (
    <section className="py-16" aria-labelledby="business-credentials">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="business-credentials" className="text-2xl font-extrabold text-ink sm:text-3xl">
          Business credentials
        </h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          EcoHaul Dubai is operated by a company registered in Dubai. Its trade licence details are
          below.
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["Registered company name", licence.legalName],
            ["Trade licence number", licence.tradeLicenceNumber],
            [
              "Licensing authority",
              `${licence.issuingAuthority} (${licence.issuingAuthorityShort})`,
            ],
            ["Licence issue date", formatDate(licence.licenceIssueDate)],
          ].map(([term, value]) => (
            <div key={term} className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {term}
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
