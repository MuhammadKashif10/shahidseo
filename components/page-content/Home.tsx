import Link from "next/link";
import Image from "next/image";
import { Check, Camera, BadgeCheck, Truck, Recycle, Phone, MessageCircle } from "lucide-react";
import { Seo } from "@/components/Seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";
import { AREAS, getAreasByRegion } from "@/data/areas";
import { getRecentBlogPosts, getSummariesBySlugs, toBlogSummary } from "@/data/blog";
import { BLOG_CLUSTERS } from "@/data/blog-clusters";
import { SITE_IMAGES } from "@/data/site-images";
import { BlogCard } from "@/components/sections/BlogCard";
import { FAQList } from "@/components/sections/FAQList";
import { CTASection } from "@/components/sections/CTASection";
import { CONTACT, telHref, waHrefWithText } from "@/data/contact";
import { webSiteSchema, organizationSchema, webPageSchema, faqSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/seo";

const steps = [
  {
    icon: Camera,
    title: "Send photos",
    description: "WhatsApp photos of the items with your area, floor and lift details, or call us.",
  },
  {
    icon: BadgeCheck,
    title: "Price confirmed",
    description:
      "We quote from the photos and confirm the price on arrival, before anything is loaded.",
  },
  {
    icon: Truck,
    title: "We carry it out",
    description:
      "The crew does all the lifting and loading, then sweeps the area it was cleared from.",
  },
  {
    icon: Recycle,
    title: "Sorted after pickup",
    description: "Reusable items, recyclable materials and residual waste go to separate routes.",
  },
];

const WE_TAKE = [
  "Furniture and mattresses",
  "Fridges, washers and other appliances",
  "Electronics and e-waste",
  "Boxes, packaging and bagged rubbish",
  "Garden waste, soil and old pots",
  "Gym equipment and other bulky items",
  "Office furniture and IT equipment",
  "Garage, storeroom and balcony clutter",
];

export const HOME_FAQS = [
  {
    q: "How much does junk removal cost in Dubai?",
    a: "The price depends on how much space the load takes in the vehicle, the type of items, and access such as floor level and lift availability. Send photos for a quote; the price is confirmed before loading. Our [junk removal cost guide](/blog/how-much-does-junk-removal-cost-in-dubai) explains typical ranges.",
  },
  {
    q: "Can you collect today?",
    a: "Often, but it depends on crew availability that day. Call or WhatsApp early with photos and we will tell you straight away. See [same-day junk removal](/services/same-day-junk-removal-dubai).",
  },
  {
    q: "What items can't you take?",
    a: "Paint, solvents and other chemicals, gas cylinders, asbestos and medical waste. Gas appliances and split AC units must be disconnected by a technician before collection.",
  },
  {
    q: "Do I need to carry anything downstairs?",
    a: "No. The crew carries items out from where they are. Check whether your building needs the service lift booked or the contractor registered in advance.",
  },
  {
    q: "What happens to my junk?",
    a: "Usable furniture and appliances are kept apart for resale or donation where possible, metals and electronics go to recyclers, and the remainder goes to licensed disposal. Read [what happens to your junk after pickup](/blog/what-happens-to-your-junk-after-pickup-dubai).",
  },
];

const HOME_TITLE = siteConfig.defaultTitle;

export default function Home() {
  const recentPosts = getRecentBlogPosts(3).map(toBlogSummary);
  const pillars = getSummariesBySlugs(BLOG_CLUSTERS.map((c) => c.pillar.slug));
  const regions = getAreasByRegion();
  const hero = SITE_IMAGES.crewLoadingTruck;
  const sorting = SITE_IMAGES.recyclingBinsSquare;

  return (
    <>
      <Seo
        jsonLd={[
          webSiteSchema(),
          organizationSchema(),
          webPageSchema({
            title: HOME_TITLE,
            description: siteConfig.defaultDescription,
            path: "/",
            primaryImage: hero.src,
          }),
          faqSchema(HOME_FAQS, "/"),
        ]}
      />

      {/* Hero: answer-first */}
      <section className="py-12 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
              <span className="text-primary-strong">Junk Removal</span> in Dubai
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              EcoHaul Dubai collects unwanted furniture, appliances, garden waste and general junk
              from homes and offices across Dubai, and handles full house, villa and office
              clearances. Send photos on WhatsApp, get the price confirmed before loading, and our
              crew does all the carrying. Usable items are kept out of general waste where a reuse
              or recycling route exists.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-95"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {CONTACT.phoneDisplay}
              </a>
              <a
                href={waHrefWithText("Hi EcoHaul, I'd like a junk removal quote. Photos attached.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-muted"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp photos
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{CONTACT.hours}</p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-card">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              priority
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* What we take */}
      <section className="border-y border-border bg-surface-muted py-10" aria-labelledby="we-take">
        <Container>
          <h2 id="we-take" className="text-lg font-bold text-ink">
            What we take away
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WE_TAKE.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-strong" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="Junk removal services"
            description="Choose the service that matches the job. Every one is booked the same way."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : undefined}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
                >
                  <h3 className="text-base font-bold text-ink group-hover:text-primary-strong">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.description}</p>
                  <span className="mt-4 text-sm font-semibold text-primary-strong">Details →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-surface-muted py-16 sm:py-20">
        <Container>
          <SectionHeading align="center" title="How junk removal works" />
          <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border-2 border-primary bg-surface">
                  <s.icon className="h-5 w-5 text-primary-strong" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-bold text-ink">
                  {i + 1}. {s.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
                  {s.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Pricing + disposal */}
      <section className="py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">How pricing works</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Junk removal is priced by the job, not by a fixed list. The quote depends on how much
              space the items take in the vehicle, what they are (fridges, mattresses and
              electronics need different disposal routes), and access: floor level, lift
              availability and carrying distance. We price from your photos and confirm on arrival
              before loading.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Read{" "}
              <Link
                href="/blog/how-much-does-junk-removal-cost-in-dubai"
                className="font-semibold text-primary-strong hover:underline"
              >
                how much junk removal costs in Dubai
              </Link>{" "}
              for typical ranges, or{" "}
              <Link
                href="/blog/what-factors-affect-junk-removal-prices-in-dubai"
                className="font-semibold text-primary-strong hover:underline"
              >
                why quotes differ
              </Link>
              .
            </p>
            <h2 className="mt-10 text-2xl font-extrabold text-ink sm:text-3xl">
              Where your junk goes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Loads are sorted after collection. Furniture and appliances in working order can go to
              resale or donation, metal and electronics to recyclers, clean green waste to
              composting, and only the remainder to licensed disposal.
            </p>
          </div>
          <Image
            src={sorting.src}
            alt={sorting.alt}
            width={sorting.width}
            height={sorting.height}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-full w-full rounded-2xl object-cover"
          />
        </Container>
      </section>

      {/* Areas by region */}
      <section className="bg-surface-muted py-16" aria-labelledby="home-areas">
        <Container>
          <h2 id="home-areas" className="text-3xl font-extrabold text-ink sm:text-4xl">
            Areas we cover in Dubai
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            We collect across Dubai. These community pages cover local access, building rules and
            typical jobs.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((g) => (
              <div key={g.region}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink">{g.region}</h3>
                <ul className="mt-3 space-y-1.5">
                  {g.areas.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/areas/${a.slug}`}
                        className="text-sm text-muted-foreground hover:text-primary-strong hover:underline"
                      >
                        {a.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/areas"
              className="text-sm font-semibold text-primary-strong hover:underline"
            >
              All {AREAS.length} area pages →
            </Link>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16" aria-labelledby="home-faq">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2
              id="home-faq"
              className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl"
            >
              Junk removal questions
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              More answers on our{" "}
              <Link href="/faq" className="font-semibold text-primary-strong hover:underline">
                FAQ page
              </Link>
              .
            </p>
          </div>
          <FAQList faqs={HOME_FAQS} />
        </Container>
      </section>

      {/* Guides */}
      <section className="bg-surface-muted py-16 sm:py-20" aria-labelledby="home-guides">
        <Container>
          <h2 id="home-guides" className="text-3xl font-extrabold text-ink sm:text-4xl">
            Popular guides
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group block h-full rounded-2xl border border-border bg-surface p-5 shadow-soft transition hover:border-primary"
                >
                  <span className="block text-base font-bold text-ink group-hover:text-primary-strong">
                    {p.title}
                  </span>
                  <span className="mt-1.5 line-clamp-2 block text-sm text-muted-foreground">
                    {p.excerpt}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 text-2xl font-extrabold text-ink sm:text-3xl">Latest articles</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className="text-sm font-semibold text-primary-strong hover:underline"
            >
              View all articles →
            </Link>
          </div>
        </Container>
      </section>

      <CTASection title="Ready to clear the clutter?" primaryLabel="Call to book" />
    </>
  );
}
