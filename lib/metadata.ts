import type { Metadata } from "next";

/**
 * Centralized metadata configuration for the Hatari Security Services site.
 * Use these to override root metadata in page-specific layouts.
 */

const baseUrl = "https://hatarisecurity.ug";
const siteName = "Hatari Security Services";
const description =
  "Vigilance without compromise. Security solutions across East Africa, and licensed overseas recruitment for the GCC. Founded 1985.";

export const defaultMetadata: Metadata = {
  title: {
    default: `${siteName} — Vigilance Without Compromise`,
    template: `%s · ${siteName}`,
  },
  description,
  metadataBase: new URL(baseUrl),
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName,
    title: siteName,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hatari Security Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description,
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: baseUrl,
  },
};

export const routes = {
  home: {
    title: "Vigilance Without Compromise",
    description,
  },
  security: {
    title: "Security Solutions — East Africa",
    description:
      "Manned guarding, K9 units, electronic security, consultancy, and VIP protection across East Africa. Risk-assessment-led deployments since 1985.",
  },
  security_manned: {
    title: "Manned Guarding — Armed & Unarmed",
    description:
      "Professional armed and unarmed security personnel for enterprises, government, and residential protection. Licensed across East Africa.",
  },
  security_k9: {
    title: "K9 Units — Trained Security Dogs",
    description:
      "Specialized K9 security units for enhanced perimeter protection and threat detection. Trained handlers, certified dogs.",
  },
  security_electronic: {
    title: "Electronic Security — CCTV & Alarms",
    description:
      "Integrated CCTV, alarm systems, and monitoring. 24/7 control centre oversight with rapid response capabilities.",
  },
  security_consultancy: {
    title: "Security Consultancy — Risk Assessment",
    description:
      "Strategic risk assessments and bespoke security strategy design. Assessment-led approach to every deployment.",
  },
  security_vip: {
    title: "VIP & Retail Protection",
    description:
      "Discreet, professional protection for high-net-worth individuals and premium retail locations.",
  },
  recruitment: {
    title: "Licensed Overseas Recruitment — GCC",
    description:
      "Fully licensed labour-export agency placing skilled and professional workers in the Gulf. Honest work abroad, done by the book.",
  },
  recruitment_apply: {
    title: "Apply for Work Abroad",
    description:
      "Submit your application for overseas work placement. We handle documentation, screening, and deployment.",
  },
  request_a_guard: {
    title: "Request a Security Quote",
    description:
      "Get a tailored security quote. Tell us about your site, and we'll assess and propose a deployment.",
  },
  pricing: {
    title: "Security Pricing — Transparent Quotes",
    description:
      "Indicative pricing for security services. Final quotes reflect risk assessment and site-specific requirements.",
  },
  about: {
    title: "About Hatari — Since 1985",
    description:
      "Forty years on watch. Hatari Security Services — founded in Kenya, licensed in Uganda, serving all of East Africa and the GCC.",
  },
  contact: {
    title: "Get in Touch",
    description:
      "Contact Hatari Security Services. Kampala, Uganda. +256-787-287798. Email: kwiringirajb@yahoo.com",
  },
};

/**
 * JSON-LD schema for structured data.
 * Include in <head> via next/script or metadata.
 */
export function getJsonLdSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "Hatari Security Services",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          "@id": `${baseUrl}/#logo`,
          url: `${baseUrl}/brand/hatari-logo.jpg`,
          width: 256,
          height: 256,
        },
        sameAs: [
          "https://www.facebook.com/hatarisecurity",
          "https://www.instagram.com/hatarisecurity",
          "https://www.linkedin.com/company/hatari-security",
        ],
        foundingDate: "1985",
        areaServed: [
          {
            "@type": "Country",
            name: "Kenya",
          },
          {
            "@type": "Country",
            name: "Uganda",
          },
          {
            "@type": "State",
            name: "East Africa Region",
          },
          {
            "@type": "Region",
            name: "Gulf Cooperation Council (GCC)",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Support",
          telephone: "+256-787-287798",
          email: "kwiringirajb@yahoo.com",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${baseUrl}/#localbusiness`,
        name: "Hatari Security Services",
        image: `${baseUrl}/brand/hatari-logo.jpg`,
        description:
          "Security Solutions & Licensed Overseas Recruitment since 1985",
        address: {
          "@type": "PostalAddress",
          addressCountry: "UG",
          addressLocality: "Kampala",
          postalCode: "145327",
          streetAddress: "P.O. Box 145327",
        },
        telephone: "+256-787-287798",
        email: "kwiringirajb@yahoo.com",
        url: baseUrl,
        priceRange: "UGX",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday"],
            opens: "09:00",
            closes: "13:00",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${baseUrl}/security#service`,
        name: "Security Solutions",
        serviceType: [
          "Manned Guarding",
          "K9 Units",
          "Electronic Security",
          "Security Consultancy",
          "VIP Protection",
        ],
        provider: {
          "@id": `${baseUrl}/#organization`,
        },
        areaServed: [
          {
            "@type": "Country",
            name: "Kenya",
          },
          {
            "@type": "Country",
            name: "Uganda",
          },
          {
            "@type": "State",
            name: "East Africa Region",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${baseUrl}/recruitment#service`,
        name: "Overseas Labour Recruitment",
        serviceType: "Employment Placement",
        provider: {
          "@id": `${baseUrl}/#organization`,
        },
        areaServed: [
          {
            "@type": "Region",
            name: "Gulf Cooperation Council (GCC)",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Hatari Security Services",
        description,
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
      },
    ],
  };
}
