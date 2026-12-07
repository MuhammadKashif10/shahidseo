import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Recycle, MessageCircle, BadgeCheck, MapPin } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { BusinessCredentials } from "@/components/sections/BusinessCredentials";
import { Seo } from "@/components/Seo";
import { CONTACT, telHref } from "@/data/contact";
import { SERVICES } from "@/data/services";
import { SITE_IMAGES } from "@/data/site-images";
import { aboutPageSchema, breadcrumbSchema, organizationSchema } from "@/lib/schema";

const principles = [
  {
    icon: BadgeCheck,
    title: "Price agreed before loading",
    description:
      "We quote from your photos and confirm the price on arrival. Nothing is loaded until you have agreed it.",
  },
  {
    icon: Recycle,
    title: "Sorted, not just dumped",
    description:
      "Loads are separated after collection so usable furniture and appliances can be reused, materials recycled, and only the remainder sent to licensed disposal.",
  },
  {
    icon: MessageCircle,
    title: "Easy to reach",
    description: `Call or WhatsApp ${CONTACT.phoneDisplay}. Most quotes are handled over WhatsApp with a few photos.`,
  },
  {
    icon: MapPin,
    title: "All of Dubai",
    description:
      "Apartments, villas, offices and shops across Dubai, from tower lifts and loading bays to villa gates and gardens.",
  },
];

const breadcrumbsData = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
];

export default function About() {
  const hero = SITE_IMAGES.crewLoadingTruck;
  const second = SITE_IMAGES.recyclingBins;

  return (
    <>
      <Seo
        jsonLd={[
          aboutPageSchema(breadcrumbsData),
          breadcrumbSchema(breadcrumbsData),
          organizationSchema(),
        ]}
      />

      <Container className="pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
      </Container>

      <section className="py-12 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              About <span className="text-primary-strong">EcoHaul Dubai</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              EcoHaul Dubai is a junk removal and clearance service for homes and businesses across
              Dubai. We collect unwanted furniture, appliances, garden waste and general junk, and
              clear whole apartments, villas and offices. Our aim is simple: make getting rid of
              things easy, price it clearly, and keep usable items out of landfill where a reuse or
              recycling route exists.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={telHref}
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:brightness-95"
              >
                Call {CONTACT.phoneDisplay}
              </a>
              <Link
                href="/services"
                className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-muted"
              >
                Our services
              </Link>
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
              className="h-full w-full object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Image
            src={second.src}
            alt={second.alt}
            width={second.width}
            height={second.height}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-auto w-full rounded-3xl object-cover"
          />
          <div>
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">What we do</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Most jobs start with a WhatsApp message and a few photos. We tell you what it will
              cost, agree a time, and the crew carries everything out of the property and loads it.
              That covers a single sofa, a balcony full of boxes, a villa garden after landscaping,
              or an office at the end of its lease.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              What we collect is sorted afterwards. Furniture and appliances in working order are
              set aside for resale or donation where possible, metals and electronics go to
              recyclers, clean garden waste is kept apart for composting, and the rest goes to
              licensed disposal.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-block rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink hover:border-primary hover:text-primary-strong"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-16" aria-labelledby="how-we-work">
        <Container>
          <h2 id="how-we-work" className="text-center text-3xl font-extrabold text-ink sm:text-4xl">
            How we work
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {principles.map((v) => (
              <div key={v.title} className="rounded-2xl bg-surface p-6 shadow-soft">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary-strong">
                  <v.icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <BusinessCredentials variant="about" />

      <CTASection title="Have something to clear?" primaryLabel="Call to book" />
    </>
  );
}
