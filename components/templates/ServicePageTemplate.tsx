import Link from "next/link";
import Image from "next/image";
import { Check, X, ArrowRight, BookOpen } from "lucide-react";
import type { Service } from "@/data/services";
import { SERVICES } from "@/data/services";
import { getAreasForService } from "@/data/areas";
import { getSummariesBySlugs } from "@/data/blog";
import { Seo } from "@/components/Seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FAQList } from "@/components/sections/FAQList";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CONTACT, telHref, waHrefWithText } from "@/data/contact";
import { serviceSchema, faqSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";

/**
 * Service page (CONT-01, AEO-01, LINK-01): answer-first summary, scope,
 * process, preparation, disposal, pricing factors, FAQs (all server-rendered),
 * supporting guides and the areas where the service is most requested.
 */
export function ServicePageTemplate({ service }: { service: Service }) {
  const path = `/services/${service.slug}`;
  const related = service.related
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s));
  const areas = getAreasForService(service.slug, 12);
  const guides = getSummariesBySlugs(service.guides);

  const breadcrumbsData = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path },
  ];

  const jsonLd = [
    serviceSchema({
      slug: service.slug,
      name: service.h1,
      serviceType: service.title.replace(/ Dubai$/, ""),
      description: service.summary,
      image: service.heroImage.src,
    }),
    faqSchema(service.faqs, path),
    breadcrumbSchema(breadcrumbsData),
    webPageSchema({
      title: service.metaTitle,
      description: service.metaDescription,
      path,
      breadcrumbs: breadcrumbsData,
      dateModified: service.updatedAt,
      primaryImage: service.heroImage.src,
    }),
  ];

  const waText = `Hi EcoHaul, I'd like a quote for ${service.shortTitle.toLowerCase()}. Photos attached.`;

  return (
    <>
      <Seo jsonLd={jsonLd} />

      <Container className="pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />
      </Container>

      {/* Hero with answer-first summary */}
      <section className="py-12 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl">
              {service.h1}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={telHref}
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:brightness-95"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <a
                href={waHrefWithText(waText)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-muted"
              >
                WhatsApp photos for a quote
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-card">
            <Image
              src={service.heroImage.src}
              alt={service.heroImage.alt}
              width={service.heroImage.width}
              height={service.heroImage.height}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* What we take / what we don't */}
      <section className="py-14">
        <Container>
          <SectionHeading
            title={`What ${service.shortTitle.toLowerCase()} covers`}
            description="Check the list before you book. If something is not listed, send a photo and ask."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
              <h3 className="text-base font-bold text-ink">We collect</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.accepted.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-strong"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-surface-muted p-6">
              <h3 className="text-base font-bold text-ink">We cannot take</h3>
              <ul className="mt-4 space-y-2.5">
                {service.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-surface-muted py-16">
        <Container>
          <SectionHeading
            align="center"
            title="How it works"
            description="The same four steps for every booking."
          />
          <div className="mt-12">
            <ProcessSteps steps={service.process} />
          </div>
        </Container>
      </section>

      {/* Preparation + disposal */}
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">How to prepare</h2>
            <ol className="mt-6 space-y-3">
              {service.preparation.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-accent-foreground">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">
              What happens to the items
            </h2>
            <div className="mt-6 space-y-4">
              {service.disposal.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing factors */}
      <section className="bg-surface-muted py-16">
        <Container>
          <SectionHeading
            title="What affects the price"
            description="There is no fixed price list because every load is different. The quote depends on these factors, and it is confirmed before loading starts."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.pricingFactors.map((f) => (
              <li
                key={f}
                className="rounded-2xl border border-border bg-surface p-5 text-sm text-ink shadow-soft"
              >
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            For typical price ranges and worked examples, read{" "}
            <Link
              href="/blog/how-much-does-junk-removal-cost-in-dubai"
              className="font-semibold text-primary-strong hover:underline"
            >
              how much junk removal costs in Dubai
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16" aria-labelledby="faq-heading">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2
              id="faq-heading"
              className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl"
            >
              {service.shortTitle}: common questions
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Not answered here? Call{" "}
              <a href={telHref} className="font-semibold text-primary-strong hover:underline">
                {CONTACT.phoneDisplay}
              </a>{" "}
              or send a WhatsApp message.
            </p>
          </div>
          <FAQList faqs={service.faqs} />
        </Container>
      </section>

      {/* Supporting guides */}
      {guides.length > 0 && (
        <section className="bg-surface-muted py-16" aria-labelledby="guides-heading">
          <Container>
            <h2
              id="guides-heading"
              className="flex items-center gap-2 text-2xl font-extrabold text-ink sm:text-3xl"
            >
              <BookOpen className="h-6 w-6 text-primary-strong" aria-hidden="true" /> Guides for{" "}
              {service.shortTitle.toLowerCase()}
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

      {/* Areas */}
      <section className="py-16" aria-labelledby="areas-heading">
        <Container>
          <h2 id="areas-heading" className="text-2xl font-extrabold text-ink sm:text-3xl">
            Where {service.shortTitle.toLowerCase()} is often booked
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            We cover all of Dubai. These community pages explain access, building rules and typical
            jobs in each area.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {areas.map((a) => (
              <Link
                key={a.slug}
                href={`/areas/${a.slug}`}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-primary hover:text-primary-strong"
              >
                {a.name}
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

      {/* Related services */}
      <section className="bg-surface-muted py-16" aria-labelledby="related-heading">
        <Container>
          <h2
            id="related-heading"
            className="text-center text-2xl font-extrabold text-ink sm:text-3xl"
          >
            Related services
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative block h-60 overflow-hidden rounded-2xl shadow-card"
              >
                <Image
                  src={s.heroImage.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-lg font-bold text-white">{s.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/90">{s.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title={`Book ${service.shortTitle.toLowerCase()} in Dubai`}
        primaryLabel={service.cta}
      />
    </>
  );
}
