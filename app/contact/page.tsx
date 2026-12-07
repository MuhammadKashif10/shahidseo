import type { Metadata } from "next";
import Contact from "@/components/page-content/Contact";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact EcoHaul Dubai | Call or WhatsApp 055 154 7371",
  description:
    "Book junk removal in Dubai by phone or WhatsApp on 055 154 7371. Send photos of the items and we reply with a price, confirmed before loading.",
  path: "/contact",
});

export default Contact;
