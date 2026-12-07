import { SITE_IMAGES, type SiteImage } from "@/data/site-images";

/**
 * Service pages (CONT-01, AEO-01, KW-01).
 *
 * Each service owns one commercial intent. The homepage owns the head term
 * "junk removal dubai"; /services/junk-removal-dubai is positioned on
 * household (mixed-load) junk removal so the two pages no longer compete.
 *
 * Content rules: no prices, response times, certifications, insurance values,
 * ratings or capacities unless the owner has verified them
 * (docs/seo/OWNER-VERIFICATION-REQUIRED.md). Pricing is described by the
 * factors that drive it, and the quote is confirmed before work starts.
 */
export type ServiceFaq = { q: string; a: string };
export type ServiceStep = { title: string; description: string };

export type Service = {
  slug: string;
  /** Name used in cards, navigation and breadcrumbs. */
  title: string;
  shortTitle: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** One-sentence card description. */
  description: string;
  /** Answer-first summary shown under the H1 (40–70 words). */
  summary: string;
  /** The search intent this page owns (documentation and differentiation). */
  intent: string;
  heroImage: SiteImage;
  accepted: string[];
  excluded: string[];
  process: ServiceStep[];
  preparation: string[];
  disposal: string[];
  pricingFactors: string[];
  faqs: ServiceFaq[];
  /** Curated supporting guides (blog slugs), most useful first. */
  guides: string[];
  /** Closely related services (slugs). */
  related: string[];
  cta: string;
  /** Last genuine content change (YYYY-MM-DD). */
  updatedAt: string;
};

const UPDATED = "2026-12-07";

const NOT_ACCEPTED_COMMON = [
  "Paint, solvents, oils, pesticides and other household chemicals",
  "Gas cylinders, fuel cans and anything pressurised",
  "Asbestos or materials suspected to contain it",
  "Medical, clinical or biological waste",
];

export const SERVICES: Service[] = [
  {
    slug: "junk-removal-dubai",
    title: "Household Junk Removal",
    shortTitle: "Household Junk",
    h1: "Household Junk Removal in Dubai",
    metaTitle: "Household Junk Removal Dubai | Mixed Loads | EcoHaul",
    metaDescription:
      "Mixed household junk collected from Dubai apartments and villas: old furniture, broken appliances, boxes and clutter in one load. Send photos for a quote.",
    description:
      "Mixed household loads collected in one visit: furniture, appliances, boxes and general clutter.",
    summary:
      "Household junk removal is for the mixed pile that builds up at home: a broken chair, an old microwave, boxes from a move, a bag of outgrown toys. We collect it all in one visit from apartments and villas across Dubai. Send photos on WhatsApp, we confirm the price before loading, and items in usable condition are kept out of general waste where a reuse route exists.",
    intent: "Mixed household junk collection (not a single bulky item, not a full clearance).",
    heroImage: SITE_IMAGES.crewLoadingTruck,
    accepted: [
      "Old furniture: chairs, tables, shelving, bed frames and mattresses",
      "Small and large household appliances, unplugged and emptied",
      "Moving boxes, packaging, polystyrene and bubble wrap",
      "Toys, baby equipment, prams and car seats",
      "Garage and storeroom clutter: tools, bikes, luggage and sports kit",
      "Electronics and cables, televisions and small electricals",
      "Bagged textiles, bedding, curtains and rugs",
      "Balcony and terrace items such as outdoor chairs and planters",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Food waste and day-to-day household rubbish that belongs in your building's bins",
    ],
    process: [
      {
        title: "Send photos",
        description:
          "WhatsApp photos of the items and tell us the floor, lift access and where the van can park.",
      },
      {
        title: "Confirm the quote",
        description:
          "We price the load from the photos and confirm it on arrival before anything is moved.",
      },
      {
        title: "Load and sweep",
        description:
          "The crew carries everything out, loads the vehicle and sweeps the area it was cleared from.",
      },
      {
        title: "Sort after collection",
        description:
          "Reusable items, recyclable materials and residual waste are separated before disposal.",
      },
    ],
    preparation: [
      "Group the items in one room or by the door if you can, so the crew is not searching cupboards.",
      "Take anything you want to keep out of the pile, including documents, keys and remote controls.",
      "Empty fridges and drain washing machines a day before collection.",
      "Check whether your building needs the service lift booked or the contractor registered in advance.",
    ],
    disposal: [
      "A mixed household load is sorted rather than tipped as one lot. Furniture and appliances that still work can go to resale or donation, metal and electronics go to recyclers, and what has no further use goes to licensed disposal.",
      "If you want to give items away yourself first, our guides on donating furniture and recycling appliances list who accepts what, so only the true leftovers need collecting.",
    ],
    pricingFactors: [
      "How much space the load takes up in the vehicle",
      "The type of items: fridges, mattresses and electronics need different disposal routes",
      "Access: floor level, lift availability and how far items are carried",
      "Whether anything needs dismantling before it can be carried out",
    ],
    faqs: [
      {
        q: "What is the difference between household junk removal and a house clearance?",
        a: "Household junk removal collects a defined pile of unwanted items while you keep living in the home. A house clearance empties whole rooms or the entire property, usually before a move or handover.",
      },
      {
        q: "Can you collect from an apartment tower without a loading bay?",
        a: "Usually yes, but the building decides how contractors move items. Tell us the building name and floor, and check with your building management whether the service lift must be booked.",
      },
      {
        q: "How do I get a quote?",
        a: "Send clear photos of the items on WhatsApp, with the area and floor. We reply with a price and confirm it on arrival before loading starts.",
      },
      {
        q: "Do you take food waste or normal bin bags?",
        a: "Day-to-day household rubbish should go in your building's bins. For larger amounts of bagged waste, see our rubbish removal service.",
      },
    ],
    guides: [
      "how-to-take-photos-for-a-junk-removal-quote-dubai",
      "which-truck-size-do-you-need-for-junk-removal-dubai",
      "how-much-does-junk-removal-cost-in-dubai",
      "what-items-can-junk-removal-companies-take-in-dubai",
      "how-to-prepare-for-your-junk-removal-pickup-dubai",
      "how-to-get-rid-of-junk-without-a-car-dubai",
      "what-happens-to-your-junk-after-pickup-dubai",
      "how-often-should-you-book-junk-removal-dubai",
    ],
    related: ["rubbish-removal-dubai", "house-clearance-dubai", "same-day-junk-removal-dubai"],
    cta: "Book a Junk Collection",
    updatedAt: UPDATED,
  },
  {
    slug: "furniture-removal-dubai",
    title: "Furniture Removal Dubai",
    shortTitle: "Furniture Removal",
    h1: "Furniture Removal in Dubai",
    metaTitle: "Furniture Removal Dubai | Sofas, Beds & Wardrobes | EcoHaul",
    metaDescription:
      "Old furniture removed from Dubai homes and offices: sofas, beds, wardrobes, dining sets and office desks, dismantled where needed. Send photos for a quote.",
    description:
      "Sofas, beds, wardrobes, dining sets and office furniture carried out, dismantled if needed and taken away.",
    summary:
      "Furniture removal covers the pieces that are too big for a car or a building bin: sofas, beds and mattresses, wardrobes, dining sets and office desks. We carry them out, dismantle what will not fit through a door or lift, and take them away. Pieces in good condition can be routed to donation or resale; the rest is broken down for recycling or disposal.",
    intent: "Removal and disposal of unwanted furniture (not moving furniture to a new home).",
    heroImage: SITE_IMAGES.armchairLivingRoom,
    accepted: [
      "Sofas, sectionals, recliners and armchairs",
      "Beds, bed frames, headboards and mattresses",
      "Wardrobes, chests of drawers and built-up storage units",
      "Dining tables, chairs, sideboards and display cabinets",
      "Majlis seating, floor cushions and daybeds",
      "Office desks, chairs, filing cabinets and meeting tables",
      "Outdoor furniture: loungers, dining sets, parasols and rattan pieces",
      "Flat-pack furniture, assembled or dismantled",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Fitted joinery that is still fixed to walls (ask your landlord before removing it)",
    ],
    process: [
      {
        title: "Share photos and sizes",
        description:
          "Send photos and rough dimensions of the large pieces, plus the floor and lift details.",
      },
      {
        title: "Plan the route out",
        description:
          "We check whether pieces fit through doors and the lift, and which need dismantling.",
      },
      {
        title: "Dismantle and carry",
        description:
          "Beds, wardrobes and tables are taken apart where needed and carried out with floors and corners protected.",
      },
      {
        title: "Route each piece",
        description:
          "Usable furniture is set aside for donation or resale; damaged pieces are separated into wood, metal and residual waste.",
      },
    ],
    preparation: [
      "Empty wardrobes, drawers and cabinets before the crew arrives.",
      "Measure large pieces against doorways and the lift if you are unsure they will fit.",
      "Keep screws and fittings for anything you have already dismantled in a labelled bag.",
      "If the furniture belongs to a landlord, get written agreement before it leaves the property.",
    ],
    disposal: [
      "Furniture in clean, working condition has the most options: charities and resale platforms accept many sofas, tables and wardrobes, and some retailers take old pieces when a new one is delivered.",
      "Broken or stained furniture is dismantled so the wood, metal and fabric can be separated. Mattresses and upholstered pieces are bulky but light, so they are priced mainly on the space they take.",
    ],
    pricingFactors: [
      "Number and size of pieces",
      "Whether dismantling is needed to get them out",
      "Floor level, lift access and carrying distance",
      "Mattresses and upholstered items, which need separate handling",
    ],
    faqs: [
      {
        q: "Do you move furniture to my new home?",
        a: "No. This service removes furniture you no longer want. For relocations you need a moving company; we can collect the pieces the movers will not take.",
      },
      {
        q: "Can you take a sofa that does not fit in the lift?",
        a: "Often it can be dismantled or carried down the stairs. Send a photo of the sofa and the lift dimensions, and check with building management whether the stairwell may be used.",
      },
      {
        q: "Will my old furniture be donated?",
        a: "Pieces that are clean, complete and safe can be offered for donation or resale. Damaged, stained or pest-affected furniture is not donated.",
      },
      {
        q: "Do you collect furniture with bed bugs?",
        a: "Tell us before booking. Infested furniture has to be wrapped and handled separately and cannot be donated; our bed bug guide explains how to prepare it.",
      },
    ],
    guides: [
      "furniture-removal-cost-breakdown-dubai",
      "how-to-dispose-of-large-furniture-in-dubai",
      "how-to-check-if-furniture-will-fit-through-doors-and-lifts-dubai",
      "how-to-dismantle-flat-pack-furniture-for-removal-dubai",
      "charity-furniture-collection-and-donation-dubai",
      "do-furniture-stores-take-away-old-furniture-dubai",
      "how-to-recycle-and-dispose-of-old-sofas-dubai",
      "how-to-dispose-of-furniture-with-bed-bugs-dubai",
    ],
    related: ["bulky-item-removal-dubai", "house-clearance-dubai", "office-cleanout-dubai"],
    cta: "Book Furniture Removal",
    updatedAt: UPDATED,
  },
  {
    slug: "appliance-removal-dubai",
    title: "Appliance Removal Dubai",
    shortTitle: "Appliance Removal",
    h1: "Appliance Removal and Disposal in Dubai",
    metaTitle: "Appliance Removal Dubai | Fridges, Washers & ACs | EcoHaul",
    metaDescription:
      "Old fridges, freezers, washing machines, cookers and AC units collected in Dubai and sent to recyclers that handle refrigerant and metals. Send photos.",
    description:
      "Fridges, freezers, washing machines, cookers, dishwashers and AC units collected for recycling.",
    summary:
      "Appliance removal is for white goods and air conditioners that have reached the end of their life. We collect fridges, freezers, washing machines, dryers, cookers, dishwashers and AC units from Dubai homes and offices. Units with refrigerant should go to a recycler that recovers the gas, and metal-heavy appliances are recycled rather than landfilled. Working units can be offered for reuse first.",
    intent: "Disposal of large household and commercial appliances (e-waste and white goods).",
    heroImage: SITE_IMAGES.oldAppliances,
    accepted: [
      "Fridges, fridge-freezers and chest freezers",
      "Washing machines, tumble dryers and washer-dryers",
      "Cookers, ovens, hobs and range hoods",
      "Dishwashers and microwaves",
      "Split and window AC units that have already been disconnected",
      "Water dispensers, wine coolers and small kitchen appliances",
      "Televisions, monitors and other household electronics",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Appliances still under an open warranty claim (the brand may need the unit)",
      "Gas connections: a qualified technician must disconnect gas appliances first",
    ],
    process: [
      {
        title: "Tell us the units",
        description:
          "Send photos showing each appliance, its approximate size and whether it is still connected.",
      },
      {
        title: "Prepare the appliance",
        description:
          "Defrost fridges and drain washing machines beforehand; gas and fixed electrical connections need a technician.",
      },
      {
        title: "Carry out safely",
        description:
          "Heavy units are moved upright where required, with floors and lift interiors protected.",
      },
      {
        title: "Recycle by type",
        description:
          "Cooling appliances, large white goods and electronics are separated so each goes to a suitable recycler.",
      },
    ],
    preparation: [
      "Switch off and defrost fridges and freezers at least a day before collection, and empty them completely.",
      "Drain washing machines and dishwashers and close the water supply valve.",
      "Arrange a qualified technician for gas cookers and hard-wired or split AC units.",
      "If the appliance is under warranty, close the claim before booking disposal.",
    ],
    disposal: [
      "Fridges, freezers and air conditioners contain refrigerant gases and insulating foam, so they should go to a recycler equipped to recover them rather than into general waste. Washing machines, cookers and dryers are mostly steel and are recovered as scrap metal.",
      "A working appliance is worth more to someone else than to a recycler. Retailer trade-in offers and donation routes are covered in our appliance guides, and we can collect only the units that are left.",
    ],
    pricingFactors: [
      "Number and type of appliances (cooling units need specialist recycling)",
      "Size and weight, for example a chest freezer or American-style fridge",
      "Floor level, lift access and whether the unit must stay upright",
      "Whether the appliance is already disconnected",
    ],
    faqs: [
      {
        q: "Do you disconnect gas cookers or split AC units?",
        a: "Gas appliances and split AC units must be disconnected by a qualified technician before collection. Once they are safely disconnected, we can remove them.",
      },
      {
        q: "Can a fridge be carried on its side?",
        a: "It is better kept upright. Tell us if your lift or stairwell is tight so we can plan how to move it.",
      },
      {
        q: "My appliance still works. Should I still book disposal?",
        a: "Consider resale, a retailer trade-in or donation first. Our guides list who accepts working appliances; book a collection for the ones nobody can use.",
      },
      {
        q: "What should I do if the appliance is still under warranty?",
        a: "Claim first and dispose second. The brand may need to inspect or collect the unit, so keep it intact until the claim is closed.",
      },
    ],
    guides: [
      "where-to-recycle-and-dispose-appliances-in-dubai",
      "where-to-donate-and-recycle-appliances-in-dubai",
      "how-to-safely-dispose-of-refrigerators-ac-units-dubai",
      "fridge-removal-dubai-preparation-guide",
      "appliance-trade-in-options-dubai",
      "what-to-do-with-a-broken-appliance-under-warranty-dubai",
      "what-to-do-with-split-ac-units-when-moving-out-dubai",
      "how-to-dispose-of-an-old-chest-freezer-dubai",
    ],
    related: ["junk-removal-dubai", "house-clearance-dubai", "bulky-item-removal-dubai"],
    cta: "Book Appliance Pickup",
    updatedAt: UPDATED,
  },
  {
    slug: "office-cleanout-dubai",
    title: "Office Cleanout Dubai",
    shortTitle: "Office Cleanout",
    h1: "Office Cleanout and Commercial Clearance in Dubai",
    metaTitle: "Office Cleanout Dubai | Desks, IT & Fit-Out Waste | EcoHaul",
    metaDescription:
      "Office cleanouts in Dubai: desks, chairs, partitions, IT equipment and archive boxes cleared for relocations, downsizing or lease handover. Plan with us.",
    description:
      "Desks, chairs, partitions, IT equipment and storerooms cleared for relocations and lease handovers.",
    summary:
      "An office cleanout clears furniture, equipment and stored items from a workplace, usually before a relocation, a downsizing or the end of a lease. We remove desks, chairs, partitions, meeting tables, archive boxes and IT equipment from offices, shops and small warehouses in Dubai. Jobs are planned around building access rules, and work can be scheduled outside business hours where the building allows it.",
    intent: "Commercial clearance of offices, shops and small commercial units.",
    heroImage: SITE_IMAGES.officeWorkstations,
    accepted: [
      "Workstations, desks, pedestals and office chairs",
      "Meeting tables, reception furniture and soft seating",
      "Demountable partitions and storage walls (once released by the fit-out contractor)",
      "Filing cabinets, lockers and shelving",
      "Computers, monitors, printers and other IT equipment",
      "Archive boxes and paper (confidential documents should be shredded first)",
      "Kitchen and break-room appliances",
      "Shop fixtures, display units and stock packaging",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Fixed building services such as ceilings, wiring or plumbing (handled by your fit-out contractor)",
      "Leased equipment that has not been released by the leasing company",
    ],
    process: [
      {
        title: "Walk through or photos",
        description: "Share an inventory, floor plan or photos, and tell us which items stay.",
      },
      {
        title: "Agree access",
        description:
          "Confirm loading bay, service lift slots and contractor registration with building management.",
      },
      {
        title: "Clear in phases",
        description:
          "Areas are cleared in the agreed order so occupied parts of the office keep working.",
      },
      {
        title: "Separate the outputs",
        description:
          "Reusable furniture, IT equipment, metal and residual waste are separated for their own routes.",
      },
    ],
    preparation: [
      "Mark clearly what stays, what goes and what belongs to the landlord.",
      "Have IT wipe or remove storage drives, and decide who keeps the data-erasure records.",
      "Return leased printers and equipment to the lessor, or get written release first.",
      "Book the loading bay and service lift with the building and register the contractor if required.",
    ],
    disposal: [
      "Office furniture is often in good enough condition for resale or donation, especially chairs, desks and storage. IT equipment goes to electronics recyclers once your IT team has dealt with the data.",
      "For lease-end jobs, the clearance is only part of the handover: reinstatement and make-good work is usually separate. Our office guides explain how the two fit together.",
    ],
    pricingFactors: [
      "Volume of furniture and equipment, and how many vehicle loads it needs",
      "Dismantling of workstations, partitions and storage walls",
      "Building access: loading bay distance, lift slots and permitted working hours",
      "IT equipment and confidential paper, which need separate handling",
    ],
    faqs: [
      {
        q: "Can you work evenings or weekends?",
        a: "Where the building allows it. Many commercial towers restrict when contractors can use loading bays and lifts, so we schedule around the slots your facilities team confirms.",
      },
      {
        q: "What happens to our computers and hard drives?",
        a: "Your IT team should wipe or remove storage before collection and keep any records they need. The equipment then goes to electronics recycling.",
      },
      {
        q: "Can you clear part of the office while staff are working?",
        a: "Yes, by clearing in phases and keeping walkways and shared equipment untouched. Agree the order and the no-go areas before the job starts.",
      },
      {
        q: "Do you handle the office reinstatement as well?",
        a: "No. We remove furniture, equipment and waste. Reinstatement work such as ceilings, partitions fixed to the building and services is done by a fit-out contractor.",
      },
    ],
    guides: [
      "what-to-do-with-old-office-furniture-during-relocation",
      "office-reinstatement-and-make-good-dubai",
      "how-to-clear-an-office-while-staff-work-dubai",
      "how-to-downsize-a-small-office-in-dubai",
      "how-to-dispose-of-old-office-printers-and-photocopiers-in-dubai",
      "shop-clearance-at-the-end-of-a-retail-lease-dubai",
      "how-to-clear-out-a-warehouse-dubai",
      "restaurant-closure-clearance-dubai",
    ],
    related: ["furniture-removal-dubai", "rubbish-removal-dubai", "appliance-removal-dubai"],
    cta: "Plan an Office Cleanout",
    updatedAt: UPDATED,
  },
  {
    slug: "garden-waste-removal-dubai",
    title: "Garden Waste Removal Dubai",
    shortTitle: "Garden Waste Removal",
    h1: "Garden Waste Removal in Dubai",
    metaTitle: "Garden Waste Removal Dubai | Fronds & Soil | EcoHaul",
    metaDescription:
      "Garden waste collected from Dubai villas: palm fronds, branches, grass cuttings, soil, old pots and broken garden furniture. Send photos for a quote.",
    description:
      "Palm fronds, branches, cuttings, soil, pots and old garden furniture cleared from villas and compounds.",
    summary:
      "Garden waste removal clears what is left after pruning, landscaping or a storm: palm fronds, branches, grass and hedge cuttings, bagged soil and sand, broken pots and worn-out garden furniture. We collect from villa gardens, roof terraces and compounds across Dubai. Clean green waste is kept separate from soil, stone and furniture so each can go to a suitable route.",
    intent: "Collection of green waste and garden debris from villas and compounds.",
    heroImage: SITE_IMAGES.gardenCuttings,
    accepted: [
      "Palm fronds, branches and hedge trimmings",
      "Grass cuttings and leaves, bagged",
      "Tree trunks and stumps that have already been cut down",
      "Bagged soil, sand and old potting compost",
      "Pots, planters and broken paving or garden stones",
      "Old irrigation pipes, fencing and trellis",
      "Garden furniture, parasols, barbecues (emptied of gas) and play equipment",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Tree felling or palm cutting itself (book a landscaper; we remove the cuttings afterwards)",
      "Pesticide and fertiliser containers that still hold product",
    ],
    process: [
      {
        title: "Show us the garden",
        description:
          "Send photos of the cuttings and debris, and tell us where a vehicle can park.",
      },
      {
        title: "Plan access",
        description:
          "We check side gates, paths and whether waste has to be carried through the house.",
      },
      {
        title: "Load and tidy",
        description: "Cuttings are loaded, soil is bagged if loose, and the area is swept.",
      },
      {
        title: "Separate the materials",
        description:
          "Green waste, soil and stone, timber and furniture are kept apart for different routes.",
      },
    ],
    preparation: [
      "Pile cuttings in one place near the gate if you can.",
      "Bag loose leaves and grass cuttings.",
      "Disconnect gas bottles from barbecues and keep them; we do not take gas cylinders.",
      "Check with your community management whether vehicles or contractors need gate access arranged.",
    ],
    disposal: [
      "Clean green waste can be composted or mulched, which is why it is kept apart from soil, stone and plastic. Mixed loads are harder to process and are more likely to end up as general waste.",
      "Soil and sand are heavy for their volume and are priced differently from bulky but light palm fronds. If you only have a small amount of cuttings, our guides explain composting at home.",
    ],
    pricingFactors: [
      "Volume of green waste and whether it is bagged",
      "Weight-heavy materials such as soil, sand, stone and paving",
      "Access: side gates, carrying distance and whether waste passes through the house",
      "Large trunks or stumps that need cutting into manageable pieces",
    ],
    faqs: [
      {
        q: "Do you cut down palm trees?",
        a: "No. A landscaper or tree specialist should fell and cut the tree. We collect the fronds, trunk sections and debris afterwards.",
      },
      {
        q: "Can you take soil and sand from a garden makeover?",
        a: "Yes, bagged or loose. Soil is heavy, so tell us roughly how much there is when you send photos.",
      },
      {
        q: "Do you collect after a storm?",
        a: "Yes. Fallen branches, fronds and broken garden items can be collected once it is safe. Keep clear of damaged structures until they have been checked.",
      },
      {
        q: "Is garden waste composted?",
        a: "Clean green waste is suitable for composting and is kept separate for that reason. Soil, stone, plastic and furniture follow other routes.",
      },
    ],
    guides: [
      "how-to-dispose-of-garden-waste-in-dubai",
      "how-to-clear-an-overgrown-villa-garden-dubai",
      "how-to-dispose-of-a-dead-palm-tree-dubai",
      "garden-debris-removal-after-a-storm-dubai",
      "how-to-remove-excess-soil-and-sand-from-a-villa-garden-dubai",
      "how-to-compost-garden-waste-dubai",
      "what-to-do-with-grass-cuttings-dubai",
      "how-to-dispose-of-old-paving-and-garden-stones-dubai",
    ],
    related: ["villa-clearance-dubai", "bulky-item-removal-dubai", "rubbish-removal-dubai"],
    cta: "Book Garden Waste Pickup",
    updatedAt: UPDATED,
  },
  {
    slug: "house-clearance-dubai",
    title: "House Clearance Dubai",
    shortTitle: "House Clearance",
    h1: "House and Apartment Clearance in Dubai",
    metaTitle: "House Clearance Dubai | Apartments & Move-Outs | EcoHaul",
    metaDescription:
      "Full house and apartment clearances in Dubai for moves, tenancy handovers, sales and estates. Room-by-room sorting, removal and a swept finish. Get a quote.",
    description:
      "Whole apartments and houses emptied for moves, tenancy handovers, sales and estates.",
    summary:
      "A house clearance empties an apartment or house, room by room, rather than collecting a single pile. It suits end-of-tenancy handovers, moving abroad, preparing a property for sale and clearing a relative’s home. We sort what you are keeping, what can be reused and what is waste, remove everything agreed and leave the rooms swept. Large villas with gardens and outbuildings are covered by villa clearance.",
    intent: "Full clearance of apartments and houses (whole-property, not a single load).",
    heroImage: SITE_IMAGES.furnishedLivingRoom,
    accepted: [
      "All furniture, mattresses and soft furnishings",
      "Kitchen contents: appliances, crockery, cookware and pantry items (sealed food only)",
      "Wardrobe contents, textiles and bedding",
      "Electronics, lamps and small appliances",
      "Storeroom, maid’s room and tower storage cage contents",
      "Balcony furniture and planters",
      "Boxes, packaging and general clutter",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Landlord-owned furniture or appliances without the landlord’s written agreement",
    ],
    process: [
      {
        title: "Agree the scope",
        description: "Walk us through the rooms by video or photos and mark what stays.",
      },
      {
        title: "Set the date",
        description:
          "Plan around your handover or moving date and the building’s move-out permit or lift booking.",
      },
      {
        title: "Clear room by room",
        description:
          "Each room is emptied in turn, with personal papers and valuables set aside for you.",
      },
      {
        title: "Hand back clean",
        description: "Rooms are swept so the property is ready for a final clean or inspection.",
      },
    ],
    preparation: [
      "Remove documents, jewellery, keys and anything sentimental before the clearance day.",
      "List landlord-owned items so they are not removed by mistake.",
      "Ask building management whether a move-out permit, lift booking or contractor registration is needed.",
      "Leave access to storerooms and parking-level storage cages.",
    ],
    disposal: [
      "A full clearance produces a mix of reusable furniture, recyclable materials and true waste. Sorting during the clearance keeps more of it out of landfill and avoids paying to dispose of items someone else would use.",
      "If you have time before the clearance, a moving sale or donation collection can reduce the volume; our guides explain how to fit those around a handover date.",
    ],
    pricingFactors: [
      "Size of the property and how full each room is",
      "Floor level, lift booking windows and carrying distance",
      "Heavy or awkward items such as pianos, safes or large wardrobes",
      "Deadline pressure, for example a same-week handover",
    ],
    faqs: [
      {
        q: "How long does a house clearance take?",
        a: "It depends on how full the property is and the building’s lift and loading arrangements. Send photos of each room and we will estimate the time before booking.",
      },
      {
        q: "Can you work to a tenancy handover date?",
        a: "Yes, book with the handover date in mind and allow time for a final clean afterwards. Check the move-out requirements with your building first.",
      },
      {
        q: "What happens to things I want to keep?",
        a: "Mark them clearly before we start. Anything personal found during the clearance, such as documents or keys, is set aside for you.",
      },
      {
        q: "Is a villa clearance different?",
        a: "Villa clearances usually add gardens, roofs, garages and staff quarters, and often take longer. See our villa clearance service for those jobs.",
      },
    ],
    guides: [
      "house-and-villa-clearance-cost-guide-dubai",
      "what-to-remove-before-rental-handover-dubai",
      "junk-removal-before-moving-house-in-dubai",
      "how-to-declutter-before-moving-in-dubai",
      "how-to-clear-a-studio-apartment-in-one-trip-dubai",
      "how-to-clear-a-tower-storage-cage-dubai",
      "how-to-clear-a-maids-room-in-a-apartment-dubai",
      "how-to-declutter-a-home-before-selling-dubai",
    ],
    related: ["villa-clearance-dubai", "furniture-removal-dubai", "junk-removal-dubai"],
    cta: "Book House Clearance",
    updatedAt: UPDATED,
  },
  {
    slug: "villa-clearance-dubai",
    title: "Villa Clearance Dubai",
    shortTitle: "Villa Clearance",
    h1: "Villa Clearance in Dubai",
    metaTitle: "Villa Clearance Dubai | Rooms, Garage & Garden | EcoHaul",
    metaDescription:
      "Villa clearances in Dubai covering every room plus garages, roofs, gardens, storerooms and staff quarters. Phased or one-go clearances. Send photos for a quote.",
    description:
      "Whole villas cleared, including garages, roofs, gardens, storerooms and staff quarters.",
    summary:
      "A villa clearance covers the whole property, not just the living areas: bedrooms and majlis, the garage, roof, garden, storerooms, driver’s and maid’s rooms. We clear villas and townhouses across Dubai before a move, sale, renovation or handover, either in one go or in phases while you are still living there. Garden waste, furniture and appliances are separated so each goes to the right route.",
    intent: "Whole-villa and townhouse clearance, including outdoor and service areas.",
    heroImage: SITE_IMAGES.modernVilla,
    accepted: [
      "Furniture and contents from every room, including majlis and guest areas",
      "Garage contents: tools, bikes, sports equipment and storage",
      "Roof and terrace clutter, old water tanks once disconnected, and satellite dishes",
      "Garden waste, pots, outdoor furniture and play equipment",
      "Staff quarters, driver’s room and outhouse contents",
      "Appliances, including outdoor fridges and laundry machines",
      "Renovation leftovers such as tiles and offcuts, bagged",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Fixed items such as built-in wardrobes, kitchens or AC ducting (contractor work)",
      "Swimming pool chemicals",
    ],
    process: [
      {
        title: "Survey the villa",
        description:
          "Photos or a video walk-through of every area, including the roof, garage and garden.",
      },
      {
        title: "Phase the work",
        description:
          "Decide whether to clear in one go or room by room while you are still living there.",
      },
      {
        title: "Clear indoor and outdoor",
        description:
          "Rooms, service areas and outdoor spaces are cleared with green waste kept separate.",
      },
      {
        title: "Leave it ready",
        description: "Areas are swept and left ready for cleaning, renovation or handover.",
      },
    ],
    preparation: [
      "Walk the villa and mark what stays, including landlord or seller items.",
      "Check roofs, lofts, storerooms and outbuildings for forgotten contents.",
      "Ask your community management whether contractor vehicles need gate access or a permit.",
      "Decide early what you will sell or donate, so it is gone before clearance day.",
    ],
    disposal: [
      "Villa clearances produce the widest mix of materials: furniture, appliances, garden waste, metal, timber and renovation debris. Keeping them separate on the day makes recycling and donation possible.",
      "When a villa is being sold or renovated, clearing in phases can keep part of the house usable. Our villa guides cover phased clearances, garages, roofs and vacant handovers.",
    ],
    pricingFactors: [
      "Size of the villa and how much each area holds",
      "Outdoor areas, roof and garage contents",
      "Heavy materials such as soil, stone or renovation debris",
      "One-go clearance or phased visits over several days",
    ],
    faqs: [
      {
        q: "Can you clear the villa while we are still living in it?",
        a: "Yes. Phased clearances work room by room, so you keep the spaces you still need until moving day.",
      },
      {
        q: "Do you clear the garden and roof as well?",
        a: "Yes, outdoor areas, roofs and garages can be included. Mention them when you send photos so they are part of the quote.",
      },
      {
        q: "Do you deal with the community gate?",
        a: "Gate procedures differ between communities. Check with your community management what contractor vehicles need, and give us the details when booking.",
      },
      {
        q: "What happens to good-quality furniture?",
        a: "Clean, complete pieces can be routed to resale or donation. Tell us if you would like to sell anything yourself first.",
      },
    ],
    guides: [
      "villa-move-out-clearance-checklist-dubai",
      "house-and-villa-clearance-cost-guide-dubai",
      "how-to-clear-a-villa-in-phases-while-still-living-there-dubai",
      "how-to-clear-out-a-villa-garage-dubai",
      "how-to-clear-a-villa-roof-dubai",
      "how-to-clear-a-villa-for-vacant-handover-to-a-buyer-dubai",
      "how-to-clear-a-villa-drivers-room-and-outhouse-dubai",
      "downsizing-from-a-villa-to-an-apartment-dubai",
    ],
    related: ["house-clearance-dubai", "garden-waste-removal-dubai", "furniture-removal-dubai"],
    cta: "Book Villa Clearance",
    updatedAt: UPDATED,
  },
  {
    slug: "rubbish-removal-dubai",
    title: "Rubbish Removal Dubai",
    shortTitle: "Rubbish Removal",
    h1: "Rubbish Removal in Dubai",
    metaTitle: "Rubbish Removal Dubai | Bagged & Excess Waste | EcoHaul",
    metaDescription:
      "Rubbish removal in Dubai for bagged waste, packaging, party and event rubbish, balcony clutter and excess waste your building bins cannot take. Book a pickup.",
    description:
      "Bagged waste, packaging, event rubbish and overflow that building bins cannot take.",
    summary:
      "Rubbish removal deals with loose and bagged waste that is too much for your building’s bins: piles of packaging after a delivery or move, bags of clutter from a clear-out, rubbish after a party or event, and junk left on balconies or in corridors. We collect it from homes, offices and small businesses in Dubai, and can discuss regular collections for premises that produce excess waste.",
    intent: "Bagged and loose general waste (volume rubbish), not specific bulky items.",
    heroImage: SITE_IMAGES.recyclingBins,
    accepted: [
      "Bagged household and office waste beyond normal bin capacity",
      "Cardboard, packaging, polystyrene and plastic wrap",
      "Waste left after a party, event or gathering at home",
      "Balcony, terrace and storeroom clutter",
      "Bags of textiles, papers and small broken items",
      "Small renovation leftovers, bagged",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Food waste and wet waste in open containers",
      "Large volumes of construction rubble (needs a skip or construction-waste contractor)",
    ],
    process: [
      {
        title: "Describe the rubbish",
        description:
          "Send a photo of the bags or pile and where it is: flat, balcony, corridor or car park.",
      },
      {
        title: "Book a slot",
        description: "We agree a collection time that fits your building’s contractor rules.",
      },
      {
        title: "Collect and clear",
        description: "Bags and loose rubbish are loaded and the area is swept.",
      },
      {
        title: "Separate recyclables",
        description:
          "Cardboard, plastics and metal are kept apart from residual waste where practical.",
      },
    ],
    preparation: [
      "Bag loose rubbish and tie bags securely.",
      "Flatten cardboard boxes to reduce volume.",
      "Keep wet or food waste out of the collection.",
      "If rubbish is in a shared corridor or parking area, tell building management it is being collected.",
    ],
    disposal: [
      "Most excess rubbish is packaging and dry waste, much of which can be recycled if it is kept clean and separate. Mixed, wet bags are harder to recycle and usually go to general disposal.",
      "If someone else has dumped junk outside your flat or in a corridor, report it to building management first; our guide explains who is responsible before you pay to remove it.",
    ],
    pricingFactors: [
      "Number of bags or volume of loose rubbish",
      "Where it is collected from (flat, balcony, corridor, car park)",
      "Heavy material mixed in, such as tiles or soil",
      "One-off collection or a regular arrangement",
    ],
    faqs: [
      {
        q: "How is rubbish removal different from household junk removal?",
        a: "Rubbish removal is for bags and loose waste. Household junk removal is for items such as furniture, appliances and clutter. Many collections include both.",
      },
      {
        q: "Can you collect rubbish after a party?",
        a: "Yes, once it is bagged. Keep food waste and liquids separate and tell us roughly how many bags there are.",
      },
      {
        q: "Do you offer regular collections?",
        a: "Ask us. For offices, shops or compounds that regularly produce more rubbish than their bins hold, we can discuss a schedule.",
      },
    ],
    guides: [
      "rubbish-removal-after-a-party-or-event-at-home-dubai",
      "how-to-clear-junk-from-a-apartment-balcony-dubai",
      "what-to-do-about-junk-dumped-in-your-building-corridor-dubai",
      "what-to-do-with-moving-boxes-and-packing-waste-dubai",
      "how-to-sort-junk-for-maximum-recycling-dubai",
      "how-to-recycle-household-waste-in-dubai",
    ],
    related: ["junk-removal-dubai", "same-day-junk-removal-dubai", "office-cleanout-dubai"],
    cta: "Book Rubbish Pickup",
    updatedAt: UPDATED,
  },
  {
    slug: "bulky-item-removal-dubai",
    title: "Bulky Item Removal Dubai",
    shortTitle: "Bulky Item Removal",
    h1: "Bulky Item Removal in Dubai",
    metaTitle: "Bulky Item Removal Dubai | Single Heavy Items | EcoHaul",
    metaDescription:
      "Single bulky or heavy items removed in Dubai: pianos, safes, gym machines, hot tubs, marble tables and oversized furniture. Send a photo and access details.",
    description:
      "Single heavy or awkward items: pianos, safes, gym machines, hot tubs and marble tables.",
    summary:
      "Bulky item removal is for one or two heavy or awkward pieces rather than a full load: a piano, a safe, a treadmill or multi-gym, a hot tub, a marble dining table or an oversized sectional. These jobs depend on access, so we plan the route out before the visit. Send a photo of the item, its approximate size and weight, and details of stairs, lifts and doorways.",
    intent: "Collection of individual heavy or oversized items.",
    heroImage: SITE_IMAGES.moversHeavyFurniture,
    accepted: [
      "Upright pianos and keyboards",
      "Safes and heavy metal cabinets",
      "Treadmills, multi-gyms, weight benches and free weights",
      "Hot tubs and inflatable or portable spas (drained)",
      "Marble, granite and stone tabletops",
      "Oversized sofas, wardrobes and display units",
      "Trampolines, play frames and large outdoor items",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Items fixed into the building that need a contractor to release them",
      "Vehicles and vehicle parts with fluids",
    ],
    process: [
      {
        title: "Photo and measurements",
        description:
          "Send a photo, approximate dimensions and weight, and how it reached its current spot.",
      },
      {
        title: "Plan the route",
        description: "We check stairs, turns, lift size and floor protection needed.",
      },
      {
        title: "Dismantle if possible",
        description:
          "Gym machines, tables and frames are taken apart where that makes the move safer.",
      },
      {
        title: "Remove and route",
        description: "Metal, stone, timber and reusable items are separated after collection.",
      },
    ],
    preparation: [
      "Measure the item and the narrowest doorway, turn and lift on the way out.",
      "Clear a path and remove fragile items nearby.",
      "Drain hot tubs and water features completely before collection.",
      "Confirm with building management whether the service lift can take the weight.",
    ],
    disposal: [
      "Heavy items are usually made of materials worth recovering: steel from gym machines and safes, stone from tabletops, and timber from pianos and furniture. Working gym equipment and pianos may also have resale value.",
      "Where a building has no lift, the carry down the stairs is the main part of the job; our guide on bulky items in buildings without a lift explains what to check.",
    ],
    pricingFactors: [
      "Weight and size of the item",
      "Stairs, tight turns and lift capacity",
      "Dismantling time",
      "Disposal route for stone, metal or mixed materials",
    ],
    faqs: [
      {
        q: "Can you remove a piano from an upper floor?",
        a: "Often, depending on the piano, the stairs and the lift. Send photos and the floor level so we can confirm whether it can be moved safely.",
      },
      {
        q: "Do you take gym equipment?",
        a: "Yes. Larger machines are usually dismantled first. Tell us the make or model if you know it.",
      },
      {
        q: "Is a single item worth booking?",
        a: "Yes, if it is too heavy or large for you to move. For several items at once, household junk removal may suit you better.",
      },
    ],
    guides: [
      "bulky-item-removal-in-buildings-without-a-lift-dubai",
      "how-to-dispose-of-old-marble-and-stone-tabletops-dubai",
      "how-to-dispose-of-an-old-sauna-and-steam-cabin-dubai",
      "how-to-check-if-furniture-will-fit-through-doors-and-lifts-dubai",
      "how-to-protect-floors-during-furniture-removal-dubai",
      "dubai-municipality-bulky-waste-collection-explained",
    ],
    related: ["furniture-removal-dubai", "junk-removal-dubai", "villa-clearance-dubai"],
    cta: "Book Bulky Pickup",
    updatedAt: UPDATED,
  },
  {
    slug: "same-day-junk-removal-dubai",
    title: "Same-Day Junk Removal Dubai",
    shortTitle: "Same-Day Pickup",
    h1: "Same-Day Junk Removal in Dubai",
    metaTitle: "Same-Day Junk Removal Dubai | Urgent Collections | EcoHaul",
    metaDescription:
      "Need junk gone today in Dubai? Call or WhatsApp early with photos and we will tell you straight away whether a same-day slot is available. Urgent pickups.",
    description: "Urgent collections booked for the same day, subject to crew availability.",
    summary:
      "Same-day junk removal is for when the deadline is today: movers cancelled, building management wants items out of a corridor, a new sofa is arriving and the old one has to go, or a handover is tomorrow morning. Call or WhatsApp with photos as early in the day as you can. We confirm straight away whether a crew can reach you today, and the price before loading.",
    intent: "Urgent, same-day booking (time-sensitive intent).",
    heroImage: SITE_IMAGES.boxTruck,
    accepted: [
      "Single items that must go today, such as a sofa or mattress",
      "Leftovers after movers have gone",
      "Items building management has asked you to remove",
      "Old furniture on the day new furniture is delivered",
      "Small to medium household loads",
    ],
    excluded: [
      ...NOT_ACCEPTED_COMMON,
      "Large clearances that need planning (book a house or villa clearance)",
    ],
    process: [
      {
        title: "Contact us early",
        description:
          "Call or WhatsApp with photos; the earlier in the day, the more likely a slot is free.",
      },
      {
        title: "Availability answer",
        description: "We tell you whether a crew can come today and in roughly what window.",
      },
      {
        title: "Price confirmed",
        description: "The quote is agreed before loading, the same way as any other collection.",
      },
      {
        title: "Collected today",
        description:
          "Items are loaded and taken away, then sorted for reuse, recycling or disposal.",
      },
    ],
    preparation: [
      "Have the items photographed and ready to show.",
      "Check now whether your building needs a lift booking or contractor pass, as these can take time.",
      "Keep the area clear so loading is quick.",
      "Make sure someone can let the crew in during the agreed window.",
    ],
    disposal: [
      "Urgent jobs are sorted in the same way as planned collections: reusable items are kept separate and the rest goes to recycling or licensed disposal.",
      "If the deadline comes from a move or handover, our guides on cancelled movers and building management requests explain what to do while you wait.",
    ],
    pricingFactors: [
      "Volume and type of items",
      "Access: floor level, lift and parking",
      "How far the crew has to travel to reach you that day",
    ],
    faqs: [
      {
        q: "Can you always come the same day?",
        a: "Not always. Same-day collection depends on where our crews are and how busy the day is. Contact us early and we will tell you straight away.",
      },
      {
        q: "Is same-day collection more expensive?",
        a: "We confirm the price before loading. Ask when you book if the timing affects the quote.",
      },
      {
        q: "What if my building needs a permit or lift booking?",
        a: "Some buildings need notice for contractor access. Check with building management first, because that can be the deciding factor for a same-day job.",
      },
    ],
    guides: [
      "what-to-do-if-your-movers-cancel-on-moving-day-dubai",
      "what-to-do-when-building-management-asks-you-to-remove-items-dubai",
      "old-item-removal-on-new-furniture-delivery-day-dubai",
      "best-times-to-schedule-junk-removal-in-dubai",
      "how-long-does-a-typical-junk-removal-job-take",
    ],
    related: ["junk-removal-dubai", "rubbish-removal-dubai", "furniture-removal-dubai"],
    cta: "Check Same-Day Availability",
    updatedAt: UPDATED,
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug) ?? null;
