// Security Solutions arm — East Africa.
// Single source for the /security grid and the 5 detail pages.
// Honest service breadth only; no invented clients, certs, or license numbers.
// Copy is a faithful draft of Appendix B — swap wording if the client's differs.

export type Service = {
  slug: string; // canonical id + icon registry key
  route: string; // detail path under /security
  title: string;
  scope: string; // one-line scope for the card
  tags: string[]; // e.g. "Armed / unarmed", "24/7", "K9"
  summary: string; // short preview line
  heroLine: string; // detail-page hero line
  included: string[]; // "what's included" bullets
  useCases: string[]; // typical use-cases
};

export const services: Service[] = [
  {
    slug: "manned-guarding",
    route: "manned-guarding",
    title: "Manned Guarding",
    scope: "Trained armed and unarmed officers for static, mobile and event posts.",
    tags: ["Armed / unarmed", "24/7"],
    summary:
      "Trained armed and unarmed officers for static, mobile, and event posts across East Africa.",
    heroLine:
      "Uniformed officers, a clear chain of command, and supervision you can actually see.",
    included: [
      "Armed and unarmed uniformed officers, vetted and trained",
      "Static guarding for premises, sites, residences and events",
      "Mobile patrols and rapid-response backup",
      "Supervised shift rotation, written post orders and inspections",
      "Incident reporting with a named supervisor on file",
    ],
    useCases: [
      "Construction sites and yards",
      "Offices and commercial premises",
      "Residential estates",
      "Events and temporary deployments",
    ],
  },
  {
    slug: "k9-units",
    route: "k9-units",
    title: "K9 Units",
    scope: "Handler-and-dog teams for detection, deterrence and access control.",
    tags: ["K9", "Detection"],
    summary:
      "Handler-and-dog teams for detection, deterrence, and access control.",
    heroLine: "A trained dog changes the maths of deterrence and search.",
    included: [
      "Explosive and narcotics detection support",
      "Patrol and guard dogs with certified handlers",
      "Access and vehicle screening at gates",
      "Crowd and perimeter deterrence for events",
    ],
    useCases: [
      "Gate and vehicle screening",
      "Warehouse and yard patrols",
      "Event security",
      "Search support on request",
    ],
  },
  {
    slug: "electronic-security",
    route: "electronic-security",
    title: "Electronic Security",
    scope: "CCTV, alarms and access control — installed, monitored and maintained.",
    tags: ["24/7 monitoring"],
    summary: "CCTV, alarms, and access control — installed, monitored, and maintained.",
    heroLine: "Cameras only matter if someone is watching and the kit keeps working.",
    included: [
      "CCTV design, installation and monitoring",
      "Intrusion alarms and panic systems",
      "Electronic access control and intercom",
      "Maintenance and response integrated with guarding",
    ],
    useCases: [
      "Retail and warehouses",
      "Offices and gated premises",
      "Multi-site monitoring",
      "Alarm-to-patrol response",
    ],
  },
  {
    slug: "security-consultancy",
    route: "consultancy",
    title: "Security Consultancy",
    scope: "Risk assessment and protective planning grounded in fieldwork.",
    tags: ["Assessment-led"],
    summary:
      "Risk assessment and protective planning grounded in four decades of fieldwork.",
    heroLine: "We look before we quote. The plan follows the risk, not a price list.",
    included: [
      "Site risk and threat assessment",
      "Security policy and procedure design",
      "Event and project security planning",
      "Independent review of existing arrangements",
    ],
    useCases: [
      "New sites and developments",
      "High-value or high-risk operations",
      "Event and project planning",
      "Second opinions on current security",
    ],
  },
  {
    slug: "vip-retail-protection",
    route: "vip-protection",
    title: "VIP & Retail Protection",
    scope: "Close protection for individuals and loss-prevention cover for retail.",
    tags: ["Close protection", "Discreet"],
    summary: "Close protection for individuals and loss-prevention cover for retail.",
    heroLine: "Low-profile when it should be, visible when it must be.",
    included: [
      "Close protection and executive escort",
      "Residential security details",
      "Retail loss prevention and floor security",
      "Discreet, plain-clothes options",
    ],
    useCases: [
      "Executive and family protection",
      "Visiting principals and delegations",
      "Retail floors and stockrooms",
      "Event VIP details",
    ],
  },
];

export function getService(routeOrSlug: string): Service | undefined {
  return services.find(
    (s) => s.route === routeOrSlug || s.slug === routeOrSlug
  );
}
