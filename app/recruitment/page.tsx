import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { ShieldFrame } from "@/components/brand/ShieldFrame";
import { AudienceTabs } from "@/components/recruitment/AudienceTabs";
import { CategoryAccordion } from "@/components/recruitment/CategoryAccordion";

export const metadata: Metadata = {
  title: "Overseas Recruitment",
  description:
    "Hatari is a licensed external labour-export company placing Ugandan workers in the GCC — legally and ethically, across eight categories. Register to apply, or hire staff.",
};

function PlaneEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 4 L3 11.5 L10 13.8 Z" />
      <path d="M10 13.8 L21 4" />
      <path d="M10 13.8 L11.6 20 L14.2 15.6" />
    </svg>
  );
}

const steps = [
  { n: "01", title: "Register", detail: "Submit your details, skills and documents." },
  { n: "02", title: "Screening", detail: "We verify identity, experience and fitness for the role." },
  { n: "03", title: "Matching", detail: "We match you to a real, legal vacancy in the GCC." },
  { n: "04", title: "Documentation", detail: "Contracts, visas and travel arranged correctly." },
  { n: "05", title: "Deployment", detail: "You travel with paperwork in order and a contact on file." },
];

export default function RecruitmentPage() {
  return (
    <main className="bg-paper text-ink">
      {/* light hero */}
      <section className="border-b border-ink/10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-xl">
            <Reveal>
              <Eyebrow arm="recruitment" tone="light">
                Licensed Overseas Recruitment
              </Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-5 text-h1 uppercase leading-[0.95] tracking-tight text-ink">
                Honest work abroad,
                <span className="block text-laurel">done by the book.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-lg text-body text-ink/70">
                Hatari Security Services is a{" "}
                <strong className="font-semibold text-ink">
                  fully licensed external labour-export company
                </strong>
                , placing Ugandan workers across the Gulf — legally, ethically,
                and with documentation handled properly. No false promises, no
                roles we can&rsquo;t place you in lawfully.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mx-auto w-full max-w-xs lg:max-w-sm">
            <ShieldFrame
              patrolColor="var(--laurel-lit)"
              contentClassName="bg-gradient-to-b from-[#10301f] to-ink"
            >
              <div className="flex h-full w-full items-center justify-center">
                <PlaneEmblem className="h-24 w-24 text-laurel-lit" />
              </div>
            </ShieldFrame>
          </Reveal>
        </div>
      </section>

      {/* two audiences */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-20">
        <Reveal className="mb-8 text-center">
          <p className="font-display text-caption uppercase tracking-[0.3em] text-ink/50">
            One agency · two doors
          </p>
          <h2 className="mt-3 text-h2 uppercase tracking-tight text-ink">
            Which one are you?
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <AudienceTabs />
        </Reveal>
      </section>

      {/* job categories */}
      <section className="border-t border-ink/10 bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
          <Reveal>
            <Eyebrow arm="recruitment" tone="light">
              Categories A–H
            </Eyebrow>
            <h2 className="mt-4 text-h2 uppercase tracking-tight text-ink">
              Eight categories we place
            </h2>
            <span
              aria-hidden="true"
              className="mt-4 block h-0.5 w-12 rounded-full bg-laurel"
            />
            <p className="mt-4 max-w-2xl text-body text-ink/70">
              Tap a category to see the roles. Destinations are across the GCC,
              subject to demand and the worker&rsquo;s legal eligibility.
            </p>
          </Reveal>

          <div className="mt-10">
            <CategoryAccordion />
          </div>
        </div>
      </section>

      {/* how placement works */}
      <section className="border-y border-laurel/20 bg-laurel/5">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <Eyebrow arm="recruitment" tone="light">
              How placement works
            </Eyebrow>
            <h2 className="mt-4 text-h2 uppercase tracking-tight text-ink">
              Register · Screen · Match · Document · Deploy
            </h2>
          </Reveal>

          <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-laurel/15 via-laurel/40 to-laurel/15 lg:block"
            />
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <li className="flex flex-col">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-laurel/40 bg-paper">
                    <span className="tabular font-display text-lg font-bold text-laurel">
                      {s.n}
                    </span>
                  </span>
                  <h3 className="mt-4 font-display text-lg uppercase tracking-wide text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/65">{s.detail}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* compliance / ethics note */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <Reveal>
          <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
            <h2 className="font-display text-sm uppercase tracking-[0.2em] text-laurel">
              Compliance &amp; ethics
            </h2>
            <div className="mt-4 grid gap-4 text-sm leading-relaxed text-ink/70 md:grid-cols-2">
              <p>
                Hatari is a licensed external labour-export company. We operate
                within Ugandan external-employment regulations and the labour laws
                of the destination country, and we place workers only in roles
                they are legally eligible for — for example,{" "}
                <strong className="font-semibold text-ink">
                  delivery riders only where local law permits
                </strong>
                .
              </p>
              <p>
                We never present aspirational roles as guaranteed, and we do not
                charge workers fees prohibited by law. Documentation — contracts,
                visas and travel — is handled openly, with a named contact on
                file from registration through deployment.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
