import type { Metadata } from "next";
import About from "@/components/page-content/About";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About EcoHaul Dubai | Junk Removal & Clearance Service",
  description:
    "EcoHaul Dubai collects unwanted furniture, appliances and junk and clears homes, villas and offices across Dubai, with prices agreed before loading.",
  path: "/about",
});

export default About;
