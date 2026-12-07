/**
 * Self-hosted site imagery (IMG-02). These are licensed stock photographs
 * (Unsplash License) downloaded and re-encoded to WebP under /images/site/.
 * They are illustrative only: alt text describes what is in the picture and
 * never presents a stock photo as EcoHaul's own crew, truck or completed job.
 * Replace with genuine company photography when it is available
 * (see docs/seo/OWNER-VERIFICATION-REQUIRED.md).
 */
export type SiteImage = { src: string; alt: string; width: number; height: number };

const img = (file: string, alt: string, width = 1200, height = 800): SiteImage => ({
  src: `/images/site/${file}.webp`,
  alt,
  width,
  height,
});

export const SITE_IMAGES = {
  crewLoadingTruck: img(
    "crew-loading-furniture-into-truck",
    "Removal crew loading furniture and boxes into the back of a truck",
  ),
  boxTruck: img("box-truck-on-city-street", "Box truck parked on a city street"),
  moversHeavyFurniture: img(
    "movers-carrying-heavy-furniture",
    "Two movers carrying a wrapped piece of heavy furniture through a room",
  ),
  oldRecliners: img(
    "old-recliner-armchairs-for-disposal",
    "Worn recliner armchairs and a sofa set aside for disposal",
  ),
  oldAppliances: img(
    "old-washing-machines-and-appliances",
    "Old washing machines and appliances stacked for recycling",
  ),
  openPlanOffice: img("open-plan-office-desks", "Open-plan office with rows of desks and chairs"),
  officeWorkstations: img(
    "office-workstations-chairs",
    "Office workstations with chairs ready to be cleared",
  ),
  officeCorridor: img(
    "empty-office-corridor",
    "Empty office corridor after furniture has been removed",
  ),
  officeCorridorSquare: img(
    "empty-office-corridor-square",
    "Empty office corridor after furniture has been removed",
    900,
    900,
  ),
  gardenCuttings: img(
    "garden-cuttings-green-waste",
    "Pile of garden cuttings, leaves and plant waste",
  ),
  gardenSeedlingsWide: img(
    "garden-seedlings-tray-wide",
    "Seedlings growing in a tray of compost",
    1200,
    500,
  ),
  furnishedLivingRoom: img(
    "furnished-living-room",
    "Furnished living room with a sofa, side tables and lamps",
  ),
  armchairLivingRoom: img(
    "armchair-living-room-interior",
    "Living room with an armchair, side table and floor lamp",
  ),
  greenSofa: img("green-fabric-sofa", "Green fabric three-seater sofa"),
  apartmentLivingRoom: img(
    "apartment-living-room-city-view",
    "Apartment living room with a city view",
  ),
  modernVilla: img("modern-villa-swimming-pool", "Modern two-storey villa with a swimming pool"),
  villaPoolTerrace: img(
    "contemporary-villa-pool-terrace",
    "Contemporary villa with a pool terrace",
  ),
  kitchenRenovation: img(
    "kitchen-under-renovation",
    "Kitchen being stripped out during a renovation",
  ),
  renovationDebris: img(
    "renovation-tile-and-mortar-debris",
    "Broken tiles and mortar left after renovation work",
  ),
  bathroom: img("modern-bathroom-interior", "Modern bathroom with a glass shower and vanity unit"),
  recyclingBins: img("colour-coded-recycling-bins", "Row of colour-coded recycling bins"),
  recyclingBinsSquare: img(
    "colour-coded-recycling-bins-square",
    "Row of colour-coded recycling bins",
    600,
    600,
  ),
  dubaiSkyline: img("dubai-skyline-burj-khalifa", "Dubai skyline with the Burj Khalifa at sunrise"),
  dubaiMarinaTowers: img(
    "dubai-marina-residential-towers",
    "High-rise residential towers in Dubai Marina",
  ),
  businessBayCanal: img(
    "business-bay-towers-water-canal",
    "Towers along the Dubai Water Canal in Business Bay",
  ),
  businessBayCanalPortrait: img(
    "business-bay-towers-water-canal-portrait",
    "Towers along the Dubai Water Canal in Business Bay",
    900,
    1100,
  ),
  burjAlArabAerial: img(
    "burj-al-arab-aerial-coast",
    "Aerial view of the Jumeirah coastline and the Burj Al Arab",
  ),
  burjAlArabBeach: img(
    "burj-al-arab-jumeirah-beach",
    "The Burj Al Arab seen from the Jumeirah coast",
  ),
} as const;

export type SiteImageKey = keyof typeof SITE_IMAGES;

/** Branded default social image (1200×630). */
export const DEFAULT_OG_IMAGE = {
  src: "/og/og-default.png",
  width: 1200,
  height: 630,
  alt: "EcoHaul Dubai — junk removal and clearance across Dubai",
};
