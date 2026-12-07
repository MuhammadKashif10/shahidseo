import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, Camera } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { Seo } from "@/components/Seo";
import { BusinessCredentials } from "@/components/sections/BusinessCredentials";
import { CONTACT, telHref, waHrefWithText } from "@/data/contact";
import { SITE_IMAGES } from "@/data/site-images";
import { contactPageSchema, organizationSchema, breadcrumbSchema } from "@/lib/schema";

const breadcrumbsData = [
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact" },
];

const QUOTE_CHECKLIST = [
  "Photos of the items, ideally one wide shot and close-ups of large pieces",
  "The area and building or villa community",
  "Floor number and whether there is a service lift",
  "Anything that needs dismantling, or appliances that are still connected",
  "Your preferred day and time",
];

export default function Contact() {
  const image = SITE_IMAGES.businessBayCanalPortrait;

  return (
    <>
      <Seo
        jsonLd={[
          contactPageSchema(breadcrumbsData),
          organizationSchema(),
          breadcrumbSchema(breadcrumbsData),
        ]}
      />

      <Container className="pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
      </Container>

      <section className="py-12 sm:py-16">
        <Container>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            Contact EcoHaul Dubai
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            The quickest way to book is to call or WhatsApp {CONTACT.phoneDisplay}. Send photos of
            what needs to go and we will reply with a price, which is confirmed on arrival before
            anything is loaded. There is no online form: phone and WhatsApp reach the team directly.
          </p>
        </Container>
      </section>

      <section className="pb-16">
        <Container className="grid items-stretch gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <InfoCard icon={Phone} label="Call" value={CONTACT.phoneDisplay} href={telHref} />
            <InfoCard
              icon={MessageCircle}
              label="WhatsApp"
              value={CONTACT.whatsappDisplay}
              href={waHrefWithText("Hi EcoHaul, I'd like a quote. Photos attached.")}
              external
            />

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Service area
              </h2>
              <p className="mt-2 inline-flex items-start gap-2 text-sm font-medium text-ink">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-strong"
                  aria-hidden="true"
                />
                All of Dubai
              </p>
              <h2 className="mt-4 border-t border-border pt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Hours
              </h2>
              <p className="mt-2 text-sm text-ink">{CONTACT.hours}</p>
              <p className="mt-4 border-t border-border pt-3 text-sm text-muted-foreground">
                We collect across Dubai. See the{" "}
                <Link href="/areas" className="font-semibold text-primary-strong hover:underline">
                  areas we cover
                </Link>
                .
              </p>
              <BusinessCredentials variant="contact" />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl shadow-card">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full min-h-[22rem] w-full object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-16" aria-labelledby="quote-checklist">
        <Container className="max-w-3xl">
          <h2
            id="quote-checklist"
            className="flex items-center gap-2 text-2xl font-extrabold text-ink sm:text-3xl"
          >
            <Camera className="h-6 w-6 text-primary-strong" aria-hidden="true" /> What to send for a
            quick quote
          </h2>
          <ul className="mt-6 list-disc space-y-2 pl-6 text-base text-ink">
            {QUOTE_CHECKLIST.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Tips on angles and what to include:{" "}
            <Link
              href="/blog/how-to-take-photos-for-a-junk-removal-quote-dubai"
              className="font-semibold text-primary-strong hover:underline"
            >
              how to take photos for a junk removal quote
            </Link>
            .
          </p>
        </Container>
      </section>

      <CTASection title="Ready to book?" />
    </>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-soft hover:border-primary"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary-strong">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="text-lg font-bold text-primary-strong">{value}</div>
      </div>
    </a>
  );
}
