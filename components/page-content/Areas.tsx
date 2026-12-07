import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { Seo } from "@/components/Seo";
import { AREAS, getAreasByRegion } from "@/data/areas";
import { AreaCard } from "@/components/sections/AreaCard";
import { AreaFilter } from "@/components/sections/AreaFilter";
import { CTASection } from "@/components/sections/CTASection";
import { CONTACT, telHref } from "@/data/contact";
import { SITE_IMAGES } from "@/data/site-images";
import { collectionPageSchema, breadcrumbSchema, itemListSchema } from "@/lib/schema";

const breadcrumbsData = [
  { name: "Home", path: "/" },
  { name: "Areas We Serve", path: "/areas" },
];

export const AREAS_DESCRIPTION =
  "Junk removal across Dubai, with a page for each of the communities we are most often booked in: access, building rules and typical jobs, grouped by part of the city.";

export default function Areas() {
  const groups = getAreasByRegion();
  const hero = SITE_IMAGES.dubaiSkyline;

  return (
    <>
      <Seo
        jsonLd={[
          collectionPageSchema({
            name: "Junk removal areas in Dubai",
            description: AREAS_DESCRIPTION,
            path: "/areas",
            breadcrumbs: breadcrumbsData,
          }),
          breadcrumbSchema(breadcrumbsData),
          itemListSchema({
            name: "Dubai communities",
            path: "/areas",
            items: groups
              .flatMap((g) => g.areas)
              .map((a) => ({ name: `Junk removal in ${a.name}`, path: `/areas/${a.slug}` })),
          }),
        ]}
      />

      <Container className="pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Areas We Serve" }]} />
      </Container>

      <section className="py-12 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Junk removal areas across <span className="text-primary-strong">Dubai</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              We collect from apartments, villas and offices across Dubai. Each community page below
              explains what a clearance there usually involves: tower lifts and loading bays, villa
              gates, parking and the jobs residents book most.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={telHref}
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:brightness-95"
              >
                Call {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-card">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <AreaFilter total={AREAS.length} />

          <div className="mt-12 space-y-14">
            {groups.map((g) => (
              <section
                key={g.region}
                data-area-region
                aria-labelledby={`region-${g.region.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                <h2
                  id={`region-${g.region.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="border-b border-border/70 pb-3 text-2xl font-extrabold text-ink sm:text-3xl"
                >
                  {g.region}
                </h2>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {g.areas.map((a) => (
                    <li key={a.slug} data-area-name={a.name.toLowerCase()}>
                      <AreaCard area={a} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-16">
        <Container className="max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Community not listed?</h2>
          <p className="mt-3 text-base text-muted-foreground">
            These pages cover the communities we are asked about most, not the limits of our
            service. If your building or villa is elsewhere in Dubai, call or WhatsApp us with the
            location and photos.
          </p>
        </Container>
      </section>

      <CTASection title="Book a collection in your area" />
    </>
  );
}
