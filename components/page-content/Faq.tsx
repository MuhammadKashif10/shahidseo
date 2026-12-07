import Link from "next/link";
import { Seo } from "@/components/Seo";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { FAQList } from "@/components/sections/FAQList";
import { CTASection } from "@/components/sections/CTASection";
import { BUSINESS } from "@/data/business";
import { CONTACT } from "@/data/contact";
import { faqSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";

export const FAQ_DESCRIPTION =
  "Answers about junk removal in Dubai: booking and pricing, what we take, same-day collection, building access, recycling and payment.";

const GROUPS: { title: string; faqs: { q: string; a: string }[] }[] = [
  {
    title: "Booking and pricing",
    faqs: [
      {
        q: "How do I book?",
        a: `Call or WhatsApp ${CONTACT.phoneDisplay} with photos of the items, the area and the floor. We reply with a price and agree a time.`,
      },
      {
        q: "How is the price worked out?",
        a: "By how much space the load takes in the vehicle, the type of items and access (floor level, lift, carrying distance). The price is confirmed on arrival before loading. See [how much junk removal costs in Dubai](/blog/how-much-does-junk-removal-cost-in-dubai).",
      },
      {
        q: "Can you come today?",
        a: "Often, depending on crew availability that day. Contact us early with photos and we will tell you straight away. See [same-day junk removal](/services/same-day-junk-removal-dubai).",
      },
      {
        q: "How do I pay?",
        a: `Accepted payment methods: ${BUSINESS.paymentAccepted.join(", ").toLowerCase()}. Ask when booking if you need an invoice for a business.`,
      },
    ],
  },
  {
    title: "What we take",
    faqs: [
      {
        q: "What items do you take?",
        a: "Furniture, mattresses, appliances, electronics, garden waste, boxes and bagged rubbish, office furniture and equipment, and bulky items such as gym machines. See [our services](/services) for details.",
      },
      {
        q: "What can't you take?",
        a: "Paint, solvents and other chemicals, gas cylinders, asbestos, and medical or clinical waste.",
      },
      {
        q: "Do you disconnect appliances?",
        a: "No. Gas cookers and split AC units must be disconnected by a qualified technician first. Fridges should be defrosted and washing machines drained before collection.",
      },
    ],
  },
  {
    title: "On collection day",
    faqs: [
      {
        q: "Do I need to bring items downstairs?",
        a: "No, the crew carries everything out. Check whether your building needs the service lift booked or the contractor registered in advance.",
      },
      {
        q: "Do I need to be at home?",
        a: "Someone needs to let the crew in and confirm what is going. If that is a building manager or neighbour, agree it in advance.",
      },
      {
        q: "Which areas do you cover?",
        a: "All of Dubai. Our [area pages](/areas) explain access and typical jobs in each community.",
      },
    ],
  },
  {
    title: "After collection",
    faqs: [
      {
        q: "What happens to my items?",
        a: "Loads are sorted. Usable furniture and appliances are set aside for resale or donation where possible, metals and electronics go to recyclers, and the remainder goes to licensed disposal. Read [what happens to your junk after pickup](/blog/what-happens-to-your-junk-after-pickup-dubai).",
      },
      {
        q: "Can I donate items myself instead?",
        a: "Yes, and it is worth doing for furniture in good condition. Our guide to [donating used furniture in Dubai](/blog/where-to-donate-used-furniture-in-dubai) lists the options; we can collect what is left.",
      },
      {
        q: "Do you offer regular collections for businesses?",
        a: "Ask us. For offices, shops or compounds that regularly produce more waste than their bins hold, we can discuss a schedule.",
      },
    ],
  },
];

const breadcrumbsData = [
  { name: "Home", path: "/" },
  { name: "FAQ", path: "/faq" },
];

export default function Faq() {
  const all = GROUPS.flatMap((g) => g.faqs);

  return (
    <>
      <Seo
        jsonLd={[
          faqSchema(all, "/faq"),
          breadcrumbSchema(breadcrumbsData),
          webPageSchema({
            title: "Junk Removal FAQ | EcoHaul Dubai",
            description: FAQ_DESCRIPTION,
            path: "/faq",
            breadcrumbs: breadcrumbsData,
          }),
        ]}
      />

      <Container className="pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      </Container>

      <section className="py-12 sm:py-16">
        <Container>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            Junk removal FAQ
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Short answers to the questions we are asked most. For anything else, call or WhatsApp{" "}
            <a
              href={`tel:${CONTACT.phoneRaw}`}
              className="font-semibold text-primary-strong hover:underline"
            >
              {CONTACT.phoneDisplay}
            </a>
            .
          </p>
          <nav aria-label="FAQ sections" className="mt-6 flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <Link
                key={g.title}
                href={`#${g.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-muted"
              >
                {g.title}
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <section className="pb-16">
        <Container className="max-w-4xl space-y-12">
          {GROUPS.map((g) => (
            <div
              key={g.title}
              id={g.title.toLowerCase().replace(/[^a-z]+/g, "-")}
              className="scroll-mt-24"
            >
              <h2 className="mb-5 text-2xl font-extrabold text-ink">{g.title}</h2>
              <FAQList faqs={g.faqs} />
            </div>
          ))}
        </Container>
      </section>

      <CTASection title="Still have a question?" />
    </>
  );
}
