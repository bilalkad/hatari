import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { ShieldFrame } from "@/components/brand/ShieldFrame";
import { HeroArcher } from "@/components/brand/HeroArcher";

const stats = [
  "Est. 1985",
  "Regional licence (Uganda)",
  "24/7 operations",
  "GCC placements",
];

export function Hero() {
  return (
    // bleed up under the fixed transparent header, pad content back below it
    <section className="relative -mt-[var(--header-h)] overflow-hidden bg-ink pt-[var(--header-h)]">
      {/* night-watch backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_75%_0%,rgba(16,146,212,0.14),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-28">
        {/* copy */}
        <div className="max-w-xl">
          <Reveal>
            <Eyebrow>Security Solutions · Since 1985</Eyebrow>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-5 text-h1 uppercase leading-[0.92] tracking-tight text-paper">
              Vigilance without
              <span className="block text-hatari-blue">compromise.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 max-w-lg text-body text-mist">
              Forty years guarding East Africa — and a licensed bridge to honest
              work in the Gulf.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild variant="gold" size="lg">
                <Link href="/request-a-guard">Request a Guard</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/security">Explore services →</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        {/* shield illustration */}
        <Reveal delay={0.1} className="mx-auto w-full max-w-sm lg:max-w-none">
          <ShieldFrame contentClassName="bg-ink" aspectClassName="aspect-[5/6]">
            <HeroArcher />
          </ShieldFrame>
        </Reveal>
      </div>

      {/* live stat strip */}
      <Reveal delay={0.2}>
        <div className="relative border-y border-line bg-steel/60 backdrop-blur-sm">
          <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-4 sm:px-8 md:justify-between">
            {stats.map((s) => (
              <li
                key={s}
                className="tabular flex items-center gap-2.5 font-display text-caption uppercase tracking-[0.18em] text-mist"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-hatari-blue" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
