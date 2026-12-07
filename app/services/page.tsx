import type { Metadata } from "next";
import Services, { SERVICES_DESCRIPTION } from "@/components/page-content/Services";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Junk Removal Services in Dubai | EcoHaul Dubai",
  description: SERVICES_DESCRIPTION,
  path: "/services",
});

export default Services;
