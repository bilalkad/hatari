import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { SectionHeading } from "@/components/brand/SectionHeading";

export const metadata: Metadata = {
  title: "About Hatari",
  description:
    "Founded in 1985. Risk-led security and licensed overseas recruitment for East Africa and the GCC.",
};

const timeline = [
  {
    year: "1985",
    title: "Founded in Kenya",
    detail:
      "Hatari Security Services established in Kenya as a risk-assessment-led security firm.",
  },
  {
    year: "1990s",
    title: "East Africa presence",
    detail:
      "Expanded manned guarding, K9 units, and electronic security across East Africa.",
  },
  {
    year: "2005",
    title: "Uganda regional arm",
    detail:
      "Licensed regional headquarters in Kampala, Uganda. Security Solutions division.",
  },
  {
    year: "2012",
    title: "Overseas Recruitment licensed",
    detail:
      "Licensed external labour-export company established to place Ugandan workers in the GCC.",
  },
  {
    year: "Today",
    title: "Two arms, one standard",
    detail:
      "Security Solutions across East Africa + Overseas Recruitment to the Gulf, under one chain of integrity.",
  },
];

const values = [
  {
    title: "Integrity",
    detail:
      "We read the risk honestly, quote fairly, and deliver exactly what was promised. No hidden fees, no shortcuts, no invented clients.",
  },
  {
    title: "Vigilance",
    detail:
      "We are on watch 24/7 — not just for threats, but for changes in the risk picture. We adjust as the situation shifts.",
  },
  {
    title: "Accountability",
    detail:
      "Named supervisors on file from day one. Transparent incident reporting. You know who to call and who is responsible.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-ink">
      {/* hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <Eyebrow arm="security">About</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 max-w-3xl text-h1 uppercase leading-[0.95] tracking-tight text-paper">
              Forty years on watch
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-body text-mist">
              Founded in 1985 in Kenya, Hatari Security Services has guarded East
              Africa with a single philosophy: read the risk, then deploy. Today we
              operate across East Africa and the Gulf, serving both security and
              recruitment with the same integrity.
            </p>
          </Reveal>
        </div>
      </section>

      {/* meaning of "Hatari" */}
      <section className="border-b border-line bg-steel/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <h2 className="text-h2 uppercase tracking-tight text-paper">
                  Hatari
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-0.5 w-12 rounded-full bg-hatari-blue"
                />
              </div>
              <p className="text-body text-mist">
                <strong className="font-semibold text-paper">Hatari</strong> is
                Swahili for &quot;danger&quot; — a single word that captures our philosophy.
                We name the danger clearly, assess it on-site, and then deploy the
                right protection. Not &quot;security&quot; as a feel-good label, but as a
                response to real, named risk. The word is also a tribute to the region
                we serve — East Africa — and to the honest, straight-talking culture
                we bring to every job.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* values */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            arm="security"
            eyebrow="How we work"
            title="Three values"
          />
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="flex flex-col rounded-xl border border-line bg-char p-6">
                <h3 className="text-h3 uppercase tracking-wide text-paper">
                  {v.title}
                </h3>
                <p className="mt-3 text-body text-mist">{v.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="border-t border-line bg-steel/40">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className="text-h2 uppercase tracking-tight text-paper">
              Our timeline
            </h2>
            <span
              aria-hidden="true"
              className="mt-3 block h-0.5 w-12 rounded-full bg-hatari-blue"
            />
          </Reveal>

          <ol className="relative mt-12 space-y-8 border-l border-line pl-8 sm:pl-10">
            {timeline.map((event, i) => (
              <Reveal key={event.year} delay={i * 0.1}>
                <li className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.35rem] top-2 h-4 w-4 rounded-full border-2 border-line bg-ink"
                  />
                  <p className="tabular font-display text-lg font-bold text-hatari-blue">
                    {event.year}
                  </p>
                  <h3 className="mt-2 text-h3 uppercase tracking-wide text-paper">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-body text-mist">{event.detail}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
