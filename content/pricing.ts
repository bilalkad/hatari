// Indicative pricing tiers for the Security Solutions arm.
// These are representative placeholders for layout — confirm real figures with the client
// before launch. No figure here should be presented as a binding quote.

export type PricingTier = {
  name: string;
  forWho: string;
  indicativeFrom: string; // representative placeholder
  includes: string[];
  highlighted?: boolean;
};

export const pricingNote =
  "Indicative tiers for illustration. Every deployment is quoted after a site assessment.";

export const pricingTiers: PricingTier[] = [
  {
    name: "Standard Post",
    forWho: "Residential & small premises",
    indicativeFrom: "On request",
    includes: [
      "Unarmed uniformed officer",
      "Single static post",
      "Supervised shift rotation",
    ],
  },
  {
    name: "Commercial",
    forWho: "Offices, retail & sites",
    indicativeFrom: "On request",
    highlighted: true,
    includes: [
      "Armed or unarmed officers",
      "Static post + mobile patrol",
      "Incident reporting and inspections",
    ],
  },
  {
    name: "Integrated",
    forWho: "Multi-site & high-risk",
    indicativeFrom: "On request",
    includes: [
      "Manned guarding + K9 option",
      "Electronic security integration",
      "Dedicated security consultancy",
    ],
  },
];
