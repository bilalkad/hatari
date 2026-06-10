import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { securityIcons } from "@/components/brand/icons";
import { services } from "@/content/services";

export function SecurityPreview() {
  return (
    <section id="security" className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              arm="security"
              eyebrow="Security Solutions · East Africa"
              title="What we guard"
              lead="Five disciplines, one chain of command — armed or unarmed, by the night or around the clock."
            />
            <Link
              href="/security"
              className="font-display text-sm uppercase tracking-[0.2em] text-hatari-blue transition-colors hover:text-paper"
            >
              All services →
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => {
            const Icon = securityIcons[svc.slug as keyof typeof securityIcons];
            return (
              <Reveal key={svc.slug} delay={(i % 3) * 0.07}>
                <Link
                  href={`/security/${svc.route}`}
                  className="group flex h-full flex-col rounded-xl border border-line bg-char p-6 hover-lift hover-accent-blue"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-ink text-hatari-blue transition-transform duration-300 group-hover:-translate-y-0.5">
                    {Icon ? <Icon className="h-6 w-6" /> : null}
                  </span>
                  <h3 className="mt-5 font-display text-xl uppercase tracking-wide text-paper">
                    {svc.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-mist">{svc.summary}</p>
                  <span className="mt-5 font-display text-caption uppercase tracking-[0.2em] text-hatari-blue opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Learn more →
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
