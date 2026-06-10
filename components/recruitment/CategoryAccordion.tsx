import { Reveal } from "@/components/ui/reveal";
import { categoryIcons } from "@/components/brand/icons";
import { jobCategories } from "@/content/jobCategories";

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="cat-acc__chev h-5 w-5 text-laurel"
    >
      <path d="M6 9 L12 15 L18 9" />
    </svg>
  );
}

// Native <details> accordion — accessible, works without JS, reduced-motion safe.
export function CategoryAccordion() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {jobCategories.map((cat, i) => {
        const Icon = categoryIcons[cat.slug as keyof typeof categoryIcons];
        return (
          <Reveal key={cat.slug} delay={(i % 2) * 0.06}>
            <details
              className="cat-acc group h-full overflow-hidden rounded-xl border border-ink/10 bg-white transition-colors open:border-laurel/40 hover:border-laurel/30"
            >
              <summary className="flex items-center gap-4 px-5 py-4">
                <span className="tabular font-display text-sm font-bold text-laurel/70">
                  {cat.letter}
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-laurel/10 text-laurel">
                  {Icon ? <Icon className="h-5 w-5" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg uppercase leading-tight tracking-wide text-ink">
                    {cat.title}
                  </span>
                  <span className="block text-xs text-ink/55">{cat.blurb}</span>
                </span>
                <Chevron />
              </summary>

              <div className="border-t border-ink/10 px-5 pb-5 pt-4">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {cat.roles.map((role) => (
                    <li
                      key={role}
                      className="flex items-start gap-2 text-sm text-ink/75"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-laurel" />
                      {role}
                    </li>
                  ))}
                </ul>

                {cat.note && (
                  <p className="mt-4 rounded-lg border border-gold-soft/40 bg-gold/5 px-3 py-2 text-xs leading-relaxed text-ink/70">
                    {cat.note}
                  </p>
                )}

                <p className="mt-4 font-display text-caption uppercase tracking-[0.2em] text-laurel">
                  Destinations: {cat.destinations}
                </p>
              </div>
            </details>
          </Reveal>
        );
      })}
    </div>
  );
}
