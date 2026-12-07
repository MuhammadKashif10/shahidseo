import Link from "next/link";
import Image from "next/image";
import { MapPin, Building2, Route, ArrowRight, BookOpen } from "lucide-react";
import type { Area } from "@/data/areas";
import { getNearbyAreas } from "@/data/areas";
import { SERVICES, type Service } from "@/data/services";
import { getSummariesBySlugs, getPostsForArea } from "@/data/blog";
import { Seo } from "@/components/Seo";
import { Container } from "@/components/ui/Container";
import { ProcessSteps, DEFAULT_STEPS } from "@/components/sections/ProcessSteps";
import { FAQList } from "@/components/sections/FAQList";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CONTACT, telHref, waHrefWithText } from "@/data/contact";
import { areaServiceSchema, faqSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";

/**
 * Area page (LOC-01, SD-02, LINK-01). Content is written per community in
 * data/area-content; this template adds a Service (not a second business
 * entity), nearby-area links, area guides and the recommended services.
 */
export function AreaPageTemplate({ area }: { area: Area }) {
  const path = `/areas/${area.slug}`;
  const services = area.services
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s));
  const nearby = getNearbyAreas(area, 6);

  // Editorial guides first, then other published articles tagged with this area.
  const editorial = getSummariesBySlugs(area.guides);
  const seen = new Set(editorial.map((g) => g.slug));
  const tagged = getPostsForArea(area.slug).filter((p) => !seen.has(p.slug));
  const guides = [...editorial, ...tagged].slice(0, 6);

  const title = `Junk Removal in ${area.name}`;
  const breadcrumbsData = [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas" },
    { name: area.name, path },
  ];

  const jsonLd = [
    areaServiceSchema({
      slug: area.slug,
      areaName: area.name,
      description: area.summary,
      services: services.map((s) => ({ name: s.title, slug: s.slug })),
    }),
    faqSchema(area.faqs, path),
    breadcrumbSchema(breadcrumbsData),
    webPageSchema({
      title: `${title} | EcoHaul Dubai`,
      description: area.metaDescription,
      path,
      breadcrumbs: breadcrumbsData,
      dateModified: area.updatedAt,
      primaryImage: area.image.src,
    }),
  ];

  return (
    <>
      <Seo jsonLd={jsonLd} />

      <Container className="pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Areas", href: "/areas" },
            { label: area.name },
          ]}
        />
      </Container>

      {/* Hero: answer-first summary */}
      <section className="py-12 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-accent-foreground">
              <MapPin className="h-3 w-3" aria-hidden="true" /> {area.region}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl">
              Junk Removal in <span className="text-primary-strong">{area.name}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {area.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={telHref}
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-95"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <a
                href={waHrefWithText(
                  `Hi EcoHaul, I need a junk collection in ${area.name}. Photos attached.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-muted"
              >
                WhatsApp photos for a quote
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${area.name} at a glance`}>
              {area.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-card">
            <Image
              src={area.image.src}
              alt={area.image.alt}
              width={area.image.width}
              height={area.image.height}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Local overview */}
      <section className="py-14">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
              Clearing junk in {area.name}
            </h2>
            <div className="mt-5 space-y-4">
              {area.overview.map((p) => (
                <p key={p} className="text-base leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-base font-bold text-ink">
                <Building2 className="h-4 w-4 text-primary-strong" aria-hidden="true" /> Property
                types
              </h3>
              <ul className="mt-3 space-y-2">
                {area.propertyTypes.map((t) => (
                  <li key={t} className="text-sm text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-base font-bold text-ink">
                <Route className="h-4 w-4 text-primary-strong" aria-hidden="true" /> Access: what to
                check before booking
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {area.accessNotes.map((n) => (
                  <li key={n} className="text-sm text-muted-foreground">
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Services for this area */}
      <section className="bg-surface-muted py-16" aria-labelledby="area-services">
        <Container>
          <h2 id="area-services" className="text-2xl font-extrabold text-ink sm:text-3xl">
            Services often booked in {area.name}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
              >
                <h3 className="text-base font-bold text-ink group-hover:text-primary-strong">
                  {s.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{s.description}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-16">
        <Container>
          <h2 className="text-center text-2xl font-extrabold text-ink sm:text-3xl">
            How booking works
          </h2>
          <div className="mt-12">
            <ProcessSteps steps={DEFAULT_STEPS} />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-surface-muted py-16" aria-labelledby="area-faq">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2
              id="area-faq"
              className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl"
            >
              {area.name}: common questions
            </h2>
          </div>
          <FAQList faqs={area.faqs} />
        </Container>
      </section>

      {/* Guides */}
      {guides.length > 0 && (
        <section className="py-16" aria-labelledby="area-guides">
          <Container>
            <h2
              id="area-guides"
              className="flex items-center gap-2 text-2xl font-extrabold text-ink sm:text-3xl"
            >
              <BookOpen className="h-6 w-6 text-primary-strong" aria-hidden="true" /> Useful guides
              for {area.name} residents
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/blog/${g.slug}`}
                    className="group block h-full rounded-2xl border border-border bg-surface p-5 shadow-soft transition hover:border-primary"
                  >
                    <span className="block text-base font-bold text-ink group-hover:text-primary-strong">
                      {g.title}
                    </span>
                    <span className="mt-1.5 line-clamp-2 block text-sm text-muted-foreground">
                      {g.excerpt}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Nearby areas */}
      {nearby.length > 0 && (
        <section className="bg-surface-muted py-16" aria-labelledby="nearby-areas">
          <Container>
            <h2 id="nearby-areas" className="text-2xl font-extrabold text-ink sm:text-3xl">
              Nearby areas we cover
            </h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {nearby.map((a) => (
                <Link
                  key={a.slug}
                  href={`/areas/${a.slug}`}
                  className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-primary hover:text-primary-strong"
                >
                  Junk removal in {a.name}
                </Link>
              ))}
              <Link
                href="/areas"
                className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:brightness-95"
              >
                All areas <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>
      )}

      <CTASection title={`Book a junk collection in ${area.name}`} primaryLabel="Call to book" />
    </>
  );
}
