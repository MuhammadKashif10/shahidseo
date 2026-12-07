import { Phone } from "lucide-react";
import { WhatsAppGlyph } from "./FloatingWhatsApp";
import { telHref, waHref } from "@/data/contact";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-surface/95 backdrop-blur lg:hidden">
      <a
        href={telHref}
        className="flex items-center justify-center gap-2 py-3 text-xs font-semibold text-ink sm:text-sm"
      >
        <Phone className="h-4 w-4 text-primary-strong" /> Call Now
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 bg-[#25D366] py-3 text-xs font-semibold text-[#052e16] sm:text-sm"
      >
        <WhatsAppGlyph className="h-5 w-5" /> WhatsApp
      </a>
    </div>
  );
}
