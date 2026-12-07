import type { AreaContent } from "@/data/area-types";
import { AREA_CONTENT_PART_1 } from "@/data/area-content/part-1";
import { AREA_CONTENT_PART_2 } from "@/data/area-content/part-2";
import { AREA_CONTENT_PART_3 } from "@/data/area-content/part-3";
import { AREA_CONTENT_PART_4 } from "@/data/area-content/part-4";
import { SITE_IMAGES, type SiteImage, type SiteImageKey } from "@/data/site-images";

export type { AreaContent, AreaFaq } from "@/data/area-types";

export type Area = AreaContent & {
  image: SiteImage;
  /** Last genuine content change (YYYY-MM-DD), used for sitemap lastmod. */
  updatedAt: string;
};

/** Date the individual area content was written (LOC-01 remediation). */
const AREA_CONTENT_UPDATED = "2026-12-07";

/** Regions used to group the /areas index, in display order. */
export const AREA_REGIONS = [
  "Marina, JLT & the Palm",
  "Emirates Living & Al Barsha",
  "Jumeirah Coast",
  "Central Dubai",
  "JVC, Motor City & Sports City",
  "Dubailand",
  "Jebel Ali & Dubai South",
  "Old Dubai & Deira",
  "East Dubai",
] as const;
export type AreaRegion = (typeof AREA_REGIONS)[number];

const REGION_BY_SLUG: Record<string, AreaRegion> = {
  "dubai-marina": "Marina, JLT & the Palm",
  "jumeirah-beach-residence": "Marina, JLT & the Palm",
  "bluewaters-island": "Marina, JLT & the Palm",
  "jumeirah-lake-towers": "Marina, JLT & the Palm",
  "palm-jumeirah": "Marina, JLT & the Palm",
  "dubai-internet-city": "Marina, JLT & the Palm",
  "al-sufouh": "Marina, JLT & the Palm",
  "the-springs": "Emirates Living & Al Barsha",
  "the-meadows": "Emirates Living & Al Barsha",
  "emirates-hills": "Emirates Living & Al Barsha",
  "the-greens": "Emirates Living & Al Barsha",
  "al-barsha": "Emirates Living & Al Barsha",
  jumeirah: "Jumeirah Coast",
  "jumeirah-1": "Jumeirah Coast",
  "jumeirah-2": "Jumeirah Coast",
  "umm-suqeim": "Jumeirah Coast",
  "business-bay": "Central Dubai",
  "downtown-dubai": "Central Dubai",
  difc: "Central Dubai",
  "dubai-design-district": "Central Dubai",
  "dubai-creek-harbour": "Central Dubai",
  meydan: "Central Dubai",
  "nad-al-sheba": "Central Dubai",
  "dubai-hills-estate": "Central Dubai",
  "jumeirah-village-circle": "JVC, Motor City & Sports City",
  "jumeirah-village-triangle": "JVC, Motor City & Sports City",
  "dubai-motor-city": "JVC, Motor City & Sports City",
  "dubai-sports-city": "JVC, Motor City & Sports City",
  "dubai-production-city": "JVC, Motor City & Sports City",
  "arabian-ranches": "Dubailand",
  "arabian-ranches-2": "Dubailand",
  "damac-hills": "Dubailand",
  "damac-hills-2": "Dubailand",
  mudon: "Dubailand",
  "al-barari": "Dubailand",
  "the-villa": "Dubailand",
  "town-square": "Dubailand",
  remraam: "Dubailand",
  "al-furjan": "Jebel Ali & Dubai South",
  "discovery-gardens": "Jebel Ali & Dubai South",
  "jumeirah-golf-estates": "Jebel Ali & Dubai South",
  "green-community-village": "Jebel Ali & Dubai South",
  "dubai-investment-park": "Jebel Ali & Dubai South",
  "dubai-south": "Jebel Ali & Dubai South",
  deira: "Old Dubai & Deira",
  "bur-dubai": "Old Dubai & Deira",
  mirdif: "East Dubai",
  "dubai-silicon-oasis": "East Dubai",
  "international-city": "East Dubai",
};

/**
 * Hero image per area, chosen to match the community's dominant property type
 * (towers, villas, offices, apartments). These are illustrative stock images;
 * the alt text describes the photo itself, not the community.
 */
const IMAGE_BY_SLUG: Record<string, SiteImageKey> = {
  "dubai-marina": "dubaiMarinaTowers",
  "jumeirah-beach-residence": "dubaiMarinaTowers",
  "bluewaters-island": "burjAlArabAerial",
  "jumeirah-lake-towers": "dubaiMarinaTowers",
  "palm-jumeirah": "burjAlArabAerial",
  "dubai-internet-city": "openPlanOffice",
  "al-sufouh": "officeWorkstations",
  "the-springs": "villaPoolTerrace",
  "the-meadows": "modernVilla",
  "emirates-hills": "modernVilla",
  "the-greens": "apartmentLivingRoom",
  "al-barsha": "furnishedLivingRoom",
  jumeirah: "burjAlArabBeach",
  "jumeirah-1": "burjAlArabBeach",
  "jumeirah-2": "villaPoolTerrace",
  "umm-suqeim": "burjAlArabBeach",
  "business-bay": "businessBayCanal",
  "downtown-dubai": "dubaiSkyline",
  difc: "businessBayCanal",
  "dubai-design-district": "openPlanOffice",
  "dubai-creek-harbour": "dubaiSkyline",
  meydan: "dubaiSkyline",
  "nad-al-sheba": "modernVilla",
  "dubai-hills-estate": "villaPoolTerrace",
  "jumeirah-village-circle": "apartmentLivingRoom",
  "jumeirah-village-triangle": "villaPoolTerrace",
  "dubai-motor-city": "furnishedLivingRoom",
  "dubai-sports-city": "apartmentLivingRoom",
  "dubai-production-city": "officeWorkstations",
  "arabian-ranches": "modernVilla",
  "arabian-ranches-2": "villaPoolTerrace",
  "damac-hills": "modernVilla",
  "damac-hills-2": "villaPoolTerrace",
  mudon: "villaPoolTerrace",
  "al-barari": "gardenCuttings",
  "the-villa": "modernVilla",
  "town-square": "furnishedLivingRoom",
  remraam: "apartmentLivingRoom",
  "al-furjan": "villaPoolTerrace",
  "discovery-gardens": "furnishedLivingRoom",
  "jumeirah-golf-estates": "modernVilla",
  "green-community-village": "gardenCuttings",
  "dubai-investment-park": "boxTruck",
  "dubai-south": "boxTruck",
  deira: "moversHeavyFurniture",
  "bur-dubai": "moversHeavyFurniture",
  mirdif: "villaPoolTerrace",
  "dubai-silicon-oasis": "apartmentLivingRoom",
  "international-city": "furnishedLivingRoom",
};

const CONTENT: AreaContent[] = [
  ...AREA_CONTENT_PART_1,
  ...AREA_CONTENT_PART_2,
  ...AREA_CONTENT_PART_3,
  ...AREA_CONTENT_PART_4,
];

export const AREAS: Area[] = CONTENT.map((c) => ({
  ...c,
  region: REGION_BY_SLUG[c.slug] ?? c.region,
  image: SITE_IMAGES[IMAGE_BY_SLUG[c.slug] ?? "dubaiSkyline"],
  updatedAt: AREA_CONTENT_UPDATED,
}));

export const getArea = (slug: string) => AREAS.find((a) => a.slug === slug) ?? null;

/**
 * Nearby communities: the area's own editorial list first, then communities
 * that list this area as nearby (so the relationship works in both directions
 * and no area is left without a nearby link pointing to it).
 */
export function getNearbyAreas(area: Area, limit = 6): Area[] {
  const forward = area.nearby.map((s) => getArea(s)).filter((a): a is Area => a !== null);
  const reverse = AREAS.filter((a) => a.nearby.includes(area.slug));
  const seen = new Set<string>([area.slug]);
  return [...forward, ...reverse]
    .filter((a) => !seen.has(a.slug) && seen.add(a.slug))
    .slice(0, limit);
}

/** Areas whose recommended services include the given service slug (most relevant first). */
export function getAreasForService(serviceSlug: string, limit = 12): Area[] {
  return AREAS.map((a) => ({ a, rank: a.services.indexOf(serviceSlug) }))
    .filter((x) => x.rank >= 0)
    .sort((x, y) => x.rank - y.rank)
    .slice(0, limit)
    .map((x) => x.a);
}

/** Areas grouped by region for the /areas index. */
export function getAreasByRegion(): { region: AreaRegion; areas: Area[] }[] {
  return AREA_REGIONS.map((region) => ({
    region,
    areas: AREAS.filter((a) => a.region === region),
  })).filter((g) => g.areas.length > 0);
}
