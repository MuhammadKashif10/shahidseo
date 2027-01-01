/**
 * Topic clusters for overlapping blog intents (KW-02).
 *
 * Each cluster has one pillar article and supporting articles, each with a
 * distinct angle. Articles in a cluster show a "More on this topic" block that
 * links to the pillar and siblings using these angles as anchor text, so each
 * URL is signalled for its own sub-intent.
 *
 * Similar keywords alone are not proof of cannibalisation. Pairs marked
 * `consolidationCandidate` overlap heavily in scope; whether to merge them
 * must be decided with Google Search Console data and owner approval
 * (docs/seo/CANNIBALIZATION.md). No URL is merged, redirected or noindexed here.
 */
export type ClusterMember = { slug: string; angle: string };

export type BlogCluster = {
  id: string;
  name: string;
  pillar: ClusterMember;
  members: ClusterMember[];
  /** Commercial page the cluster supports. */
  service?: string;
  consolidationCandidates?: [string, string][];
};

export const BLOG_CLUSTERS: BlogCluster[] = [
  {
    id: "cost",
    name: "Junk removal costs in Dubai",
    service: "junk-removal-dubai",
    pillar: {
      slug: "how-much-does-junk-removal-cost-in-dubai",
      angle: "How much junk removal costs in Dubai (overview)",
    },
    members: [
      {
        slug: "what-factors-affect-junk-removal-prices-in-dubai",
        angle: "Why quotes differ: the seven price factors",
      },
      {
        slug: "how-to-estimate-junk-removal-cost-in-dubai",
        angle: "Estimate your own cost with a 5-step worksheet",
      },
      {
        slug: "item-by-item-junk-removal-pricing-dubai",
        angle: "Pricing single items versus a bundled load",
      },
      { slug: "furniture-removal-cost-breakdown-dubai", angle: "Furniture removal costs by item" },
      {
        slug: "house-and-villa-clearance-cost-guide-dubai",
        angle: "Full house and villa clearance costs",
      },
      {
        slug: "how-to-split-junk-removal-costs-with-flatmates-dubai",
        angle: "Splitting the cost with flatmates",
      },
      {
        slug: "is-professional-junk-removal-worth-it-in-dubai",
        angle: "Is paying for junk removal worth it?",
      },
      {
        slug: "junk-removal-vs-skip-hire-in-dubai",
        angle: "Junk removal or skip hire: which costs less?",
      },
      { slug: "junk-removal-vs-man-and-van-dubai", angle: "Junk removal or a man and van?" },
      {
        slug: "tipping-etiquette-for-junk-removal-crews-in-dubai",
        angle: "Should you tip the crew?",
      },
    ],
    consolidationCandidates: [
      [
        "how-to-estimate-junk-removal-cost-in-dubai",
        "what-factors-affect-junk-removal-prices-in-dubai",
      ],
    ],
  },
  {
    id: "fridge",
    name: "Fridge and AC disposal",
    service: "appliance-removal-dubai",
    pillar: {
      slug: "how-to-safely-dispose-of-refrigerators-ac-units-dubai",
      angle: "Fridge and AC disposal: refrigerant and recycling",
    },
    members: [
      {
        slug: "fridge-removal-dubai-preparation-guide",
        angle: "Collection-day preparation checklist for a fridge",
      },
      {
        slug: "how-to-dispose-of-an-old-fridge-in-dubai",
        angle: "Water lines, floor protection and choosing a route",
      },
      {
        slug: "what-to-do-with-split-ac-units-when-moving-out-dubai",
        angle: "Split AC units when moving out",
      },
      { slug: "how-to-dispose-of-an-old-chest-freezer-dubai", angle: "Chest freezers" },
      { slug: "how-to-dispose-of-an-old-window-ac-unit-dubai", angle: "Window AC units" },
      {
        slug: "how-to-dispose-of-an-old-portable-air-conditioner-dubai",
        angle: "Portable AC units",
      },
    ],
    consolidationCandidates: [
      ["how-to-dispose-of-an-old-fridge-in-dubai", "fridge-removal-dubai-preparation-guide"],
    ],
  },
  {
    id: "furniture-donation",
    name: "Donating, selling or disposing of old furniture",
    service: "furniture-removal-dubai",
    pillar: {
      slug: "how-to-dispose-of-large-furniture-in-dubai",
      angle: "Four responsible ways to dispose of old furniture",
    },
    members: [
      {
        slug: "where-to-donate-used-furniture-in-dubai",
        angle: "Which charities accept furniture donations",
      },
      {
        slug: "charity-furniture-collection-and-donation-dubai",
        angle: "Preparing for a charity furniture pickup",
      },
      {
        slug: "how-to-sell-or-donate-used-furniture-in-dubai",
        angle: "Selling used furniture before giving it away",
      },
      {
        slug: "where-to-dispose-and-donate-old-furniture-dubai",
        angle: "Disposal routes when reuse is not possible",
      },
      {
        slug: "do-furniture-stores-take-away-old-furniture-dubai",
        angle: "Do furniture stores take the old piece away?",
      },
    ],
    consolidationCandidates: [
      [
        "how-to-dispose-of-large-furniture-in-dubai",
        "where-to-dispose-and-donate-old-furniture-dubai",
      ],
    ],
  },
  {
    id: "appliances",
    name: "Old appliances: reuse, recycling and disposal",
    service: "appliance-removal-dubai",
    pillar: {
      slug: "where-to-recycle-and-dispose-appliances-in-dubai",
      angle: "Where to dispose of old appliances, by type",
    },
    members: [
      {
        slug: "where-to-donate-and-recycle-appliances-in-dubai",
        angle: "Where to donate working appliances",
      },
      { slug: "appliance-trade-in-options-dubai", angle: "Retailer trade-in options" },
      {
        slug: "what-to-do-with-a-broken-appliance-under-warranty-dubai",
        angle: "Broken appliances still under warranty",
      },
    ],
  },
  {
    id: "moving",
    name: "Clearing junk before a move",
    service: "house-clearance-dubai",
    pillar: {
      slug: "junk-removal-before-moving-house-in-dubai",
      angle: "Clearing junk before moving house (timeline)",
    },
    members: [
      {
        slug: "how-to-declutter-before-moving-in-dubai",
        angle: "Deciding what to keep with a new-home fit test",
      },
      {
        slug: "what-to-remove-before-rental-handover-dubai",
        angle: "What tenants must remove before handover",
      },
      {
        slug: "villa-move-out-clearance-checklist-dubai",
        angle: "Villa move-out clearance checklist",
      },
      {
        slug: "what-to-do-with-moving-boxes-and-packing-waste-dubai",
        angle: "Moving boxes and packing waste",
      },
      {
        slug: "what-to-do-if-your-movers-cancel-on-moving-day-dubai",
        angle: "If your movers cancel on moving day",
      },
    ],
  },
  {
    id: "garden",
    name: "Garden waste",
    service: "garden-waste-removal-dubai",
    pillar: {
      slug: "how-to-dispose-of-garden-waste-in-dubai",
      angle: "Sorting and disposing of garden waste",
    },
    members: [
      {
        slug: "how-to-compost-garden-waste-dubai",
        angle: "Composting garden waste in Dubai’s climate",
      },
      {
        slug: "what-to-do-with-grass-cuttings-dubai",
        angle: "Grass cuttings: leave, mulch, compost or bag",
      },
      { slug: "how-to-dispose-of-a-dead-palm-tree-dubai", angle: "Removing a dead palm tree" },
      {
        slug: "garden-debris-removal-after-a-storm-dubai",
        angle: "Clearing garden debris after a storm",
      },
      {
        slug: "how-to-remove-excess-soil-and-sand-from-a-villa-garden-dubai",
        angle: "Excess soil and sand",
      },
      {
        slug: "how-to-clear-a-rented-villa-garden-before-moving-out-dubai",
        angle: "Clearing a rented villa garden before moving out",
      },
    ],
  },
];

/** The cluster an article belongs to (as pillar or member), if any. */
export function getClusterForPost(slug: string): BlogCluster | null {
  return (
    BLOG_CLUSTERS.find((c) => c.pillar.slug === slug || c.members.some((m) => m.slug === slug)) ??
    null
  );
}
