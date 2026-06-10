import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { categoryIcons } from "@/components/brand/icons";
import { jobCategories } from "@/content/jobCategories";

// The single light "paper" band — hopeful, open contrast for the recruitment arm.
export function RecruitmentPreview() {
  return (
    <section id="recruitment" className="bg-paper text-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow arm="recruitment" tone="light">
                Overseas Recruitment · GCC
              </Eyebrow>
              <h2 className="mt-4 text-h2 uppercase tracking-tight text-ink">
                Honest work in the Gulf
              </h2>
              <span
                aria-hidden="true"
                className="mt-4 block h-0.5 w-12 rounded-full bg-laurel"
              />
              <p className="mt-4 text-body text-ink/70">
                A licensed external labour-export agency placing East African
                workers across eight categories — with documentation handled
                properly and people treated with dignity.
              </p>
            </div>
            <Link
              href="/recruitment"
              className="font-display text-sm uppercase tracking-[0.2em] text-laurel transition-colors hover:text-laurel-lit"
            >
              How it works →
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {jobCategories.map((cat, i) => {
            const Icon = categoryIcons[cat.slug as keyof typeof categoryIcons];
            return (
              <Reveal key={cat.slug} delay={(i % 4) * 0.06}>
                <Link
                  href={`/recruitment#${cat.slug}`}
                  className="group flex h-full items-start gap-3 rounded-xl border border-ink/10 bg-white p-4 transition-colors hover:border-laurel/50 hover:bg-laurel/5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-laurel/10 text-laurel transition-transform duration-300 group-hover:-translate-y-0.5">
                    {Icon ? <Icon className="h-5 w-5" /> : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm uppercase leading-tight tracking-wide text-ink">
                      {cat.title}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-ink/60">
                      {cat.blurb}
                    </span>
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
