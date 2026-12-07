import Link from "next/link";
import Image from "next/image";
import { CONTACT, telHref, waHref } from "@/data/contact";
import { Container } from "@/components/ui/Container";
import { SERVICES } from "@/data/services";
import { getAreasByRegion } from "@/data/areas";
import { BLOG_CATEGORIES, CATEGORY_SLUGS } from "@/data/blog";
import { BUSINESS } from "@/data/business";
import { BusinessCredentials } from "@/components/sections/BusinessCredentials";

const company = [
  { label: "About us", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "FAQ", to: "/faq" },
  { label: "All guides", to: "/blog" },
  ...BLOG_CATEGORIES.map((c) => ({
    // The "Guides" category would otherwise read "Guides guides".
    label: c === "Guides" ? "Practical guides" : `${c} guides`,
    to: `/blog/category/${CATEGORY_SLUGS[c]}`,
  })),
];

export function Footer() {
  // One community per region, so every part of Dubai is reachable from every page (LINK-02).
  const areaLinks = getAreasByRegion().map((g) => ({
    label: g.areas[0].name,
    to: `/areas/${g.areas[0].slug}`,
  }));

  return (
    <footer className="mt-24 border-t border-border bg-surface-muted">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/images/site/logo-192.webp"
            unoptimized
            alt={BUSINESS.name}
            width={128}
            height={128}
            className="h-20 w-20 object-contain"
          />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Junk removal and clearances for homes and businesses across Dubai.
          </p>
          <div className="mt-4 space-y-1 text-sm text-muted-foreground">
            <a href={telHref} className="block hover:text-ink">
              Call: {CONTACT.phoneDisplay}
            </a>
            <a href={waHref} target="_blank" rel="noreferrer" className="block hover:text-ink">
              WhatsApp: {CONTACT.whatsappDisplay}
            </a>
            <span className="block">{CONTACT.hours}</span>
          </div>
        </div>

        <FooterCol
          title="Services"
          links={SERVICES.map((s) => ({ label: s.title, to: `/services/${s.slug}` }))}
        />
        <FooterCol title="Company & guides" links={company} />
        <FooterCol title="Areas" links={[...areaLinks, { label: "All areas", to: "/areas" }]} />
      </Container>

      <div className="border-t border-border/70 px-4 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {BUSINESS.name}. Junk removal across Dubai.
        <BusinessCredentials variant="footer" />
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">{title}</h2>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l.to}>
            <Link href={l.to} className="hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
