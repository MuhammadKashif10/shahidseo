"use client";

import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/**
 * Records phone and WhatsApp clicks as lead events. One delegated listener on
 * the document covers every call and WhatsApp link on the site, so no other
 * component needs to change. Only mounted when analytics is configured.
 */
export function ConversionTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!link || link.dataset.track === "share") return;
      const href = link.getAttribute("href") ?? "";
      const method = href.startsWith("tel:")
        ? "phone"
        : /wa\.me|whatsapp/i.test(href)
          ? "whatsapp"
          : null;
      if (!method) return;
      const payload = {
        method,
        page_path: window.location.pathname,
        link_text: link.textContent?.trim().slice(0, 80),
      };
      window.gtag?.("event", "generate_lead", payload);
      window.dataLayer?.push({ event: "contact_click", ...payload });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
