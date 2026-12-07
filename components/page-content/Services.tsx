import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { Seo } from "@/components/Seo";
import { SERVICES } from "@/data/services";
import { CTASection } from "@/components/sections/CTASection";
import { ProcessSteps, DEFAULT_STEPS } from "@/components/sections/ProcessSteps";
import { collectionPageSchema, breadcrumbSchema, itemListSchema } from "@/lib/schema";

const breadcrumbsData = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export const SERVICES_DESCRIPTION =
  "Junk removal services in Dubai: household junk, furniture, appliances, bulky items, rubbish, garden waste, office cleanouts and full house or villa clearances.";

/** Which service fits which job: helps visitors (and search engines) tell similar services apart (KW-01). */
const CHOOSER: { need: string; slug: string }[] = [
  { need: "A mixed pile of household junk", slug: "junk-removal-dubai" },
  { need: "Bags of rubbish, packaging or event waste", slug: "rubbish-removal-dubai" },
  { need: "It has to go today", slug: "same-day-junk-removal-dubai" },
  { need: "Sofas, beds, wardrobes or office desks", slug: "furniture-removal-dubai" },
  { need: "One heavy item such as a piano or gym machine", slug: "bulky-item-removal-dubai" },
  { need: "Fridges, washing machines or AC units", slug: "appliance-removal-dubai" },
  { need: "An apartment or house emptied", slug: "house-clearance-dubai" },
  { need: "A whole villa, including garage, roof and garden", slug: "villa-clearance-dubai" },
  {
    need: "Palm fronds, cuttings, soil or old garden furniture",
    slug: "garden-waste-removal-dubai",
  },
  { need: "An office, shop or small warehouse cleared", slug: "office-cleanout-dubai" },
];

export default function Services() {
  const bySlug = new Map(SERVICES.map((s) => [s.slug, s]));

  return (
    <>
      <Seo
        jsonLd={[
          collectionPageSchema({
            name: "Junk removal services in Dubai",
            description: SERVICES_DESCRIPTION,
            path: "/services",
            breadcrumbs: breadcrumbsData,
          }),
          breadcrumbSchema(breadcrumbsData),
          itemListSchema({
            name: "Junk removal services",
            path: "/services",
            items: SERVICES.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
          }),
        ]}
      />

      <Container className="pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      </Container>

      <section className="py-12 sm:py-16">
        <Container>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            Junk removal services in Dubai
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Ten services, one booking process: send photos, get the price confirmed before loading,
            and we carry everything out. Items that can be reused or recycled are separated from
            general waste. Not sure which service you need? Use the guide below.
          </p>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
                >
                  <h2 className="text-lg font-bold text-ink group-hover:text-primary-strong">
                    {s.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.description}</p>
                  <span className="mt-5 text-sm font-semibold text-primary-strong">
                    See what’s included →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface-muted py-16" aria-labelledby="chooser">
        <Container>
          <h2 id="chooser" className="text-2xl font-extrabold text-ink sm:text-3xl">
            Which service do I need?
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-muted text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-3">
                    You have…
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Book
                  </th>
                </tr>
              </thead>
              <tbody>
                {CHOOSER.map((row) => {
                  const s = bySlug.get(row.slug);
                  if (!s) return null;
                  return (
                    <tr key={row.slug} className="border-t border-border/70">
                      <td className="px-5 py-3 text-ink">{row.need}</td>
                      <td className="px-5 py-3">
                        <Link
                          href={`/services/${s.slug}`}
                          className="font-semibold text-primary-strong hover:underline"
                        >
                          {s.title}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading align="center" title="How booking works" />
          <div className="mt-12">
            <ProcessSteps steps={DEFAULT_STEPS} />
          </div>
        </Container>
      </section>

      <CTASection
        title="Not sure what you need?"
        description="Send photos on WhatsApp and we will tell you which service fits and what it costs."
      />
    </>
  );
}
