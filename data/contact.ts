import { BUSINESS } from "@/data/business";

/** Backwards-compatible view of the business contact details (see data/business.ts). */
export const CONTACT = {
  phoneRaw: BUSINESS.phone.raw,
  phoneIntl: BUSINESS.phone.intl,
  phoneDisplay: BUSINESS.phone.display,
  whatsappDisplay: BUSINESS.whatsapp.display,
  hours: BUSINESS.hours,
};

export { telHref, waHref, waHrefWithText } from "@/data/business";
