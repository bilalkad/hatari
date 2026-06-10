import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/brand/SectionHeading";

// A real 4-step sequence — numbering is justified because order matters.
const steps = [
  {
    n: "01",
    title: "Assess",
    detail: "A site survey and threat assessment — we look before we quote.",
  },
  {
    n: "02",
    title: "Plan",
    detail: "A protection plan scoped to the risk, the site and your hours.",
  },
  {
    n: "03",
    title: "Deploy",
    detail: "Vetted, trained officers and equipment placed under clear command.",
  },
  {
    n: "04",
    title: "Monitor",
    detail: "Supervised patrols, inspections and reporting — adjusted as risk shifts.",
  },
];

export function Process() {
  return (
    <section className="border-t border-line bg-steel/40">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            arm="security"
            eyebrow="How we work"
            title="Assess · Plan · Deploy · Monitor"
            lead="A real sequence, not a slogan. Security is a loop, and we run it continuously."
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting rail on desktop */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-hatari-blue/10 via-hatari-blue/40 to-hatari-blue/10 lg:block"
          />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <li className="relative flex flex-col">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-hatari-blue/40 bg-ink">
                  <span className="tabular font-display text-lg font-bold tracking-wide text-hatari-blue">
                    {s.n}
                  </span>
                </span>
                <h3 className="mt-5 font-display text-xl uppercase tracking-wide text-paper">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm text-mist">{s.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
