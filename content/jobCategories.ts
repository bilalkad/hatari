// Overseas Recruitment arm — GCC placements (Categories A–H).
// Hatari is a fully licensed external labour-export recruitment company.
// Role lists follow Appendix C verbatim — keep the legal caveats (delivery
// riders only where legally eligible, agricultural workers where demand
// exists) and Category H's "as the company grows" framing. No guarantees of
// aspirational roles as currently available.

export type JobCategory = {
  slug: string; // icon registry key
  letter: string; // A–H
  title: string;
  blurb: string; // short line for home chips
  roles: string[];
  destinations: string;
  /** Honest qualifier shown on the category (used for the aspirational Category H). */
  note?: string;
};

export const jobCategories: JobCategory[] = [
  {
    slug: "domestic",
    letter: "A",
    title: "Domestic & Household Workers",
    blurb: "Housemaids, nannies, caregivers, and household staff for Gulf homes.",
    roles: [
      "Housemaids",
      "Nannies",
      "Caregivers",
      "Elderly-care assistants",
      "Private home cleaners",
      "House cooks",
    ],
    destinations: "GCC",
  },
  {
    slug: "hospitality",
    letter: "B",
    title: "Hospitality & Tourism Workers",
    blurb: "Hotel, restaurant, and housekeeping crews for the GCC service sector.",
    roles: [
      "Hotel cleaners",
      "Room attendants",
      "Waiters/waitresses",
      "Kitchen helpers",
      "Restaurant assistants",
      "Laundry attendants",
      "Housekeeping staff",
    ],
    destinations: "GCC",
  },
  {
    slug: "cleaning",
    letter: "C",
    title: "Cleaning & Facility Management",
    blurb: "Commercial, institutional, and deep-cleaning teams.",
    roles: [
      "Office cleaners",
      "Mall cleaners",
      "School cleaners",
      "Hospital cleaners",
      "Deep-cleaning staff",
      "Building-maintenance assistants",
    ],
    destinations: "GCC",
  },
  {
    slug: "security-support",
    letter: "D",
    title: "Security & Support Staff",
    blurb: "Guarding and site-support roles drawing on our own security background.",
    roles: [
      "Security guards",
      "Access-control assistants",
      "Parking attendants",
      "Camp supervisors",
      "Site assistants",
    ],
    destinations: "GCC",
  },
  {
    slug: "construction",
    letter: "E",
    title: "Construction & Technical Helpers",
    blurb: "General helpers and trade assistants for Gulf construction sites.",
    roles: [
      "General helpers",
      "Masons' assistants",
      "Electrician assistants",
      "Plumbing assistants",
      "Warehouse workers",
      "Loading/offloading staff",
    ],
    destinations: "GCC",
  },
  {
    slug: "logistics",
    letter: "F",
    title: "Drivers & Logistics",
    blurb: "Drivers, warehouse, and supply-chain hands.",
    roles: [
      "Light-vehicle drivers",
      "Delivery riders (where legally eligible)",
      "Warehouse assistants",
      "Store helpers",
      "Packing staff",
    ],
    destinations: "GCC",
  },
  {
    slug: "skilled",
    letter: "G",
    title: "Skilled & Semi-Skilled",
    blurb: "Tradespeople across personal-care, mechanical, and technical fields.",
    roles: [
      "Tailors",
      "Beauticians",
      "Salon workers",
      "Barbers",
      "Welders",
      "Mechanics",
      "Machine operators",
      "Agricultural workers (where demand exists)",
    ],
    destinations: "GCC",
  },
  {
    slug: "professional-admin",
    letter: "H",
    title: "Professional & Administrative",
    blurb: "Office, customer-service, and healthcare placements.",
    roles: [
      "Receptionists",
      "Office assistants",
      "Customer-service agents",
      "Call-centre agents",
      "Sales representatives",
      "Nurses & healthcare assistants",
    ],
    destinations: "GCC",
    note: "As the company grows, we can also supply these professional and administrative roles. We list them honestly as a growing capability — not a current guarantee. Placements depend on demand and the worker meeting destination licensing rules.",
  },
];
