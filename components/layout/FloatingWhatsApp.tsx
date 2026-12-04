import { Phone } from "lucide-react";
import { CONTACT, telHref, waHref } from "@/data/contact";

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.004 3C8.82 3 3.004 8.817 3.004 16c0 2.29.6 4.53 1.74 6.5L3 29l6.69-1.71A12.95 12.95 0 0 0 16.004 29C23.18 29 29 23.183 29 16S23.18 3 16.004 3Zm0 23.62c-1.96 0-3.88-.53-5.56-1.52l-.4-.24-3.97 1.02 1.06-3.87-.26-.4A10.57 10.57 0 0 1 5.38 16c0-5.86 4.77-10.62 10.63-10.62 5.85 0 10.61 4.76 10.61 10.62 0 5.85-4.76 10.62-10.62 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.53 1.82.67.76.24 1.46.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/** Floating contact buttons: Call on the left, WhatsApp on the right. Desktop only; mobile uses MobileStickyBar. */
export function FloatingWhatsApp() {
  return (
    <>
      <a
        href={telHref}
        aria-label={`Call us on ${CONTACT.phoneDisplay}`}
        className="group fixed bottom-20 left-4 z-30 hidden items-center lg:bottom-6 lg:left-6 lg:flex"
      >
        <span className="relative flex h-12 w-12 lg:h-14 lg:w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-primary/15 transition duration-200 group-hover:scale-105 group-hover:shadow-xl">
          <span
            className="absolute inset-0 animate-ping rounded-full bg-primary/30 [animation-duration:2.5s]"
            aria-hidden="true"
          />
          <Phone className="relative h-5 w-5 lg:h-6 lg:w-6" />
        </span>
        <span className="pointer-events-none ml-3 hidden lg:inline whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition duration-200 group-hover:opacity-100">
          Call {CONTACT.phoneDisplay}
        </span>
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-20 right-4 z-30 hidden flex-row-reverse items-center lg:bottom-6 lg:right-6 lg:flex"
      >
        <span className="relative flex h-12 w-12 lg:h-14 lg:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-[#25D366]/15 transition duration-200 group-hover:scale-105 group-hover:bg-[#1EBE5A] group-hover:shadow-xl">
          <span
            className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/30 [animation-duration:2.5s]"
            aria-hidden="true"
          />
          <WhatsAppGlyph className="relative h-6 w-6 lg:h-7 lg:w-7" />
        </span>
        <span className="pointer-events-none mr-3 hidden lg:inline whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition duration-200 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
      </a>
    </>
  );
}
