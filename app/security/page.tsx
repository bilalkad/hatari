import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { Button } from "@/components/ui/button";
import { securityIcons } from "@/components/brand/icons";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Security Solutions",
  description:
    "Manned guarding, K9 units, electronic security, consultancy and VIP protection across East Africa — assessment-led, under one chain of command. Since 1985.",
};

const protects = [
  "Enterprise",
  "Government facilities",
  "Residential",
  "Retail",
  "VIP",
];

export default function SecurityPage() {
  return (
    <main className="bg-ink">
      {/* sub-hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_0%,rgba(16,146,212,0.14),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <Reveal>
            <Eyebrow arm="security">Security Solutions · East Africa</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 max-w-4xl text-h1 uppercase leading-[0.95] tracking-tight text-paper">
              Read the risk.
              <span className="block text-hatari-blue">Then deploy.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-body text-mist">
              Security is a risk problem before it is a manpower problem. For four
              decades we have read sites across East Africa — the approaches, the
              blind spots, the hours that matter — and matched them with trained
              officers, dogs and electronics under a single chain of command. We
              assess first, then deploy, then keep watching.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild variant="gold" size="lg">
                <Link href="/request-a-guard">Request a guard</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="tel:+256787287798" className="tabular">
                  Talk to operations · +256-787-287798
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* services grid */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <h2 className="text-h2 uppercase tracking-tight text-paper">
            Five disciplines, one command
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-0.5 w-12 rounded-full bg-hatari-blue"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => {
            const Icon = securityIcons[svc.slug as keyof typeof securityIcons];
            return (
              <Reveal key={svc.slug} delay={(i % 3) * 0.07}>
                <Link
                  href={`/security/${svc.route}`}
                  className="group flex h-full flex-col rounded-xl border border-line bg-char p-6 transition-colors hover:border-hatari-blue/50"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-ink text-hatari-blue transition-transform duration-300 group-hover:-translate-y-0.5">
                      {Icon ? <Icon className="h-6 w-6" /> : null}
                    </span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {svc.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line px-2 py-0.5 font-display text-[0.6rem] uppercase tracking-widest text-mist"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-xl uppercase tracking-wide text-paper">
                    {svc.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-mist">{svc.scope}</p>
                  <span className="mt-5 font-display text-caption uppercase tracking-[0.2em] text-hatari-blue">
                    View service →
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* who we protect */}
      <section className="border-y border-line bg-steel/40">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <p className="font-display text-caption uppercase tracking-[0.3em] text-mist">
                Who we protect
              </p>
              <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                {protects.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2.5 font-display text-sm uppercase tracking-[0.15em] text-paper"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-hatari-blue" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* consultancy / risk-assessment callout */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#0f2a3a] via-char to-ink p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_120%_at_85%_0%,rgba(232,233,41,0.10),transparent_55%)]"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-display text-caption uppercase tracking-[0.3em] text-gold-soft">
                  Not sure what you need?
                </p>
                <h2 className="mt-3 text-h2 uppercase tracking-tight text-paper">
                  Start with an assessment
                </h2>
                <p className="mt-4 text-body text-mist">
                  Our consultancy reads your site and threat profile first, then
                  recommends the lightest arrangement that actually holds. No
                  template, no upsell — a plan scoped to the real risk.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3">
                <Button asChild variant="gold" size="lg">
                  <Link href="/request-a-guard">Book a risk assessment</Link>
                </Button>
                <Link
                  href="/security/consultancy"
                  className="text-center font-display text-caption uppercase tracking-[0.2em] text-hatari-blue transition-colors hover:text-paper"
                >
                  About our consultancy →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
