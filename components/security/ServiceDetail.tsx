import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { ShieldFrame } from "@/components/brand/ShieldFrame";
import { Button } from "@/components/ui/button";
import { securityIcons } from "@/components/brand/icons";
import { DuotonePlate } from "@/components/security/DuotonePlate";
import type { Service } from "@/content/services";

function Check({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12.5 L10 17.5 L19 6.5" />
    </svg>
  );
}

export function ServiceDetail({ service }: { service: Service }) {
  const Icon = securityIcons[service.slug as keyof typeof securityIcons];

  return (
    <main className="bg-ink">
      {/* sub-hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <Link
              href="/security"
              className="font-display text-caption uppercase tracking-[0.2em] text-mist transition-colors hover:text-paper"
            >
              ← All security services
            </Link>
          </Reveal>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-xl">
              <Reveal delay={0.05}>
                <Eyebrow arm="security">Security Solutions</Eyebrow>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-5 text-h1 uppercase leading-[0.95] tracking-tight text-paper">
                  {service.title}
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-5 max-w-lg text-body text-mist">
                  {service.heroLine}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-hatari-blue/30 bg-hatari-blue/10 px-3 py-1 font-display text-caption uppercase tracking-widest text-hatari-blue"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button asChild variant="gold" size="lg">
                    <Link href="/request-a-guard">Request a guard</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href="tel:+256787287798" className="tabular">
                      +256-787-287798
                    </a>
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="mx-auto w-full max-w-xs lg:max-w-sm">
              <ShieldFrame contentClassName="bg-gradient-to-b from-[#0f2a3a] to-ink">
                <div className="flex h-full w-full items-center justify-center">
                  {Icon ? (
                    <Icon className="h-24 w-24 text-hatari-blue" aria-hidden="true" />
                  ) : null}
                </div>
              </ShieldFrame>
            </Reveal>
          </div>
        </div>
      </section>

      {/* what's included + use-cases */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <h2 className="text-h3 uppercase tracking-wide text-paper">
                What&rsquo;s included
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-0.5 w-12 rounded-full bg-hatari-blue"
              />
              <ul className="mt-7 flex flex-col gap-4">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-hatari-blue/40 text-hatari-blue">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-body text-mist">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h2 className="text-h3 uppercase tracking-wide text-paper">
                Typical use-cases
              </h2>
              <span
                aria-hidden="true"
                className="mt-3 block h-0.5 w-12 rounded-full bg-gold"
              />
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {service.useCases.map((u) => (
                  <li
                    key={u}
                    className="rounded-lg border border-line bg-char px-4 py-3 text-sm text-mist"
                  >
                    {u}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <DuotonePlate Icon={Icon} label={service.title} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* quote CTA */}
      <section className="border-t border-line bg-steel/40">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-h3 uppercase tracking-wide text-paper">
              Put {service.title.toLowerCase()} on your site
            </h2>
            <p className="mt-2 max-w-xl text-body text-mist">
              Tell us the site and the risk — we&rsquo;ll scope it after a survey,
              not over the phone.
            </p>
          </div>
          <Button asChild variant="gold" size="lg" className="shrink-0">
            <Link href="/request-a-guard">Request a quote</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
