import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Hatari's pricing is honest and assessment-led. Security is quoted after a site survey, not a phone call.",
};

const tiers = [
  {
    name: "Standard",
    desc: "Single site, day or fixed-hours guarding",
    from: "UGX 800,000",
    to: "UGX 1,000,000",
    features: ["Unarmed officers", "Scheduled shifts", "Basic incident reporting"],
  },
  {
    name: "Enhanced",
    desc: "Multi-site, extended hours, or mixed armed/unarmed",
    from: "UGX 1,000,000",
    to: "UGX 1,200,000",
    features: [
      "Armed & unarmed options",
      "24/7 supervision",
      "K9 available",
      "Regular inspections",
    ],
  },
  {
    name: "Specialist",
    desc: "High-risk, large deployments, integrated electronics",
    from: "UGX 1,200,000+",
    to: "Custom",
    features: [
      "Full armed deployment",
      "K9 units",
      "CCTV + alarm monitoring",
      "VIP protection",
      "Consultancy included",
    ],
  },
];

export default function PricingPage() {
  return (
    <main className="bg-ink">
      {/* hero */}
      <section className="relative border-b border-line">
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <Eyebrow arm="security">Pricing</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 max-w-3xl text-h1 uppercase leading-[0.95] tracking-tight text-paper">
              Quoted after we read the risk
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-body text-mist">
              We do not have fixed prices because security is not fixed. The cost
              depends on the threat, scope, site layout, armed vs. unarmed, K9 needs,
              and how many sites we cover. We assess on-site, then quote.
            </p>
          </Reveal>
        </div>
      </section>

      {/* security arm pricing */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            arm="security"
            eyebrow="Security Solutions (East Africa)"
            title="Indicative Pricing Guide"
            lead="These ranges are typical for the Ugandan security market. Your actual cost depends on threat level, scope, armed status, K9 presence, and site count. All figures are per guard, per month, UGX."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-char p-8">
                <h3 className="text-h3 uppercase tracking-wide text-paper">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm text-mist">{tier.desc}</p>
                <div className="mt-6 border-t border-line pt-6">
                  <p className="text-caption uppercase tracking-[0.2em] text-mist">
                    Typical range
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-gold">
                    {tier.from}
                  </p>
                  <p className="text-sm text-mist/60">to {tier.to}</p>
                </div>
                <ul className="mt-6 flex-1 space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-mist">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-hatari-blue" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant="gold"
                  size="lg"
                  className="mt-8 w-full"
                >
                  <Link href="/request-a-guard">Request a quote</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* disclaimer */}
        <Reveal delay={0.2} className="mt-12">
          <div className="rounded-xl border border-gold/20 bg-gold/5 p-6">
            <p className="text-sm text-mist">
              <strong className="font-semibold text-gold">Indicative only.</strong>{" "}
              These ranges are based on typical Ugandan market rates for security
              services. Your final quote will reflect your site&rsquo;s actual risk,
              the scope of services, staffing levels, and any specialist needs (K9,
              electronics, VIP protection). <strong>Request a tailored quote</strong>{" "}
              for an accurate figure.
            </p>
          </div>
        </Reveal>
      </section>

      {/* recruitment arm note */}
      <section className="border-t border-line bg-steel/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-h2 uppercase tracking-tight text-paper">
                Overseas Recruitment Fees
              </h2>
              <p className="mt-4 text-body text-mist">
                Placement fees for overseas recruitment follow licensed labour-export
                regulations and are confirmed per contract. We do not quote a fee in
                advance — the amount depends on the role, destination, and the
                worker&rsquo;s qualifications.
              </p>
              <p className="mt-4 text-body text-mist">
                <Link
                  href="/contact"
                  className="text-hatari-blue transition-colors hover:text-gold"
                >
                  Contact our operations desk
                </Link>{" "}
                for a specific quote based on your hiring needs.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
