import type { Metadata } from "next";
import Faq, { FAQ_DESCRIPTION } from "@/components/page-content/Faq";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Junk Removal FAQ | Prices, Items & Booking | EcoHaul Dubai",
  description: FAQ_DESCRIPTION,
  path: "/faq",
});

export default Faq;
