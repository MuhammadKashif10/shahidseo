import type { Metadata } from "next";
import Areas, { AREAS_DESCRIPTION } from "@/components/page-content/Areas";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Junk Removal Areas in Dubai | Communities We Cover | EcoHaul",
  description: AREAS_DESCRIPTION,
  path: "/areas",
});

export default Areas;
