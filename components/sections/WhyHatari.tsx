import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/brand/SectionHeading";
import {
  GuardPost,
  ClipboardShield,
  CctvNode,
  type IconProps,
} from "@/components/brand/icons";

type Pillar = {
  mark: string;
  title: string;
  detail: string;
  Icon?: (p: IconProps) => JSX.Element;
  gold?: boolean;
};

// Honest trust signals only — founding year, breadth, licensing, method.
// No invented performance numbers, clients, or certifications.
const pillars: Pillar[] = [
  {
    mark: "1985",
    title: "Founded in Kenya",
    detail: "Four decades on watch, with a licensed regional presence in Uganda.",
    gold: true,
  },
  {
    mark: "Full-spectrum",
    title: "Breadth of service",
    detail:
      "Manned guarding, K9, electronic security, consultancy and VIP protection.",
    Icon: GuardPost,
  },
  {
    mark: "Two regions",
    title: "Licensed reach",
    detail: "Security across East Africa; licensed labour export to the GCC.",
    Icon: CctvNode,
  },
  {
    mark: "Assessment-led",
    title: "Method, not templates",
    detail: "Every deployment is scoped to the actual threat after a site survey.",
    Icon: ClipboardShield,
  },
];

export function WhyHatari() {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            arm="security"
            eyebrow="Why Hatari"
            title="Trust, earned honestly"
            lead="No inflated numbers. Just what four decades on the ground actually buys you."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) * 0.07}>
              <div className="flex h-full flex-col rounded-xl border border-line bg-char p-6 hover-lift hover-accent-blue">
                <div className="flex items-center justify-between">
                  <span
                    className={`tabular font-display text-2xl uppercase tracking-wide ${
                      p.gold ? "text-gold" : "text-paper"
                    }`}
                  >
                    {p.mark}
                  </span>
                  {p.Icon ? (
                    <p.Icon className="h-6 w-6 text-hatari-blue" />
                  ) : (
                    <span className="shield-clip h-7 w-6 border border-line bg-ink" />
                  )}
                </div>
                <h3 className="mt-4 font-display text-base uppercase tracking-wide text-paper">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-mist">{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
