import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { ShieldFrame } from "@/components/brand/ShieldFrame";
import { cn } from "@/lib/utils";
import type { IconProps } from "@/components/brand/icons";

function ShieldEmblem(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3 L19 6 V11 C19 16 12 21 12 21 C12 21 5 16 5 11 V6 Z" />
      <path d="M9 12 l2 2 l4 -4" />
    </svg>
  );
}

function DepartureEmblem(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M21 4 L3 11.5 L10 13.8 Z" />
      <path d="M10 13.8 L21 4" />
      <path d="M10 13.8 L11.6 20 L14.2 15.6" />
    </svg>
  );
}

type Arm = {
  title: string;
  promise: string;
  href: string;
  Emblem: (p: IconProps) => JSX.Element;
  accentText: string;
  accentBg: string;
  patrolColor: string;
  gradient: string;
};

const ARMS: Arm[] = [
  {
    title: "Security Solutions",
    promise: "Trained officers, K9 and electronic security across East Africa.",
    href: "/security",
    Emblem: ShieldEmblem,
    accentText: "text-hatari-blue",
    accentBg: "bg-hatari-blue",
    patrolColor: "var(--hatari-blue)",
    gradient: "from-[#0f2a3a] to-ink",
  },
  {
    title: "Overseas Recruitment",
    promise: "Licensed placement of GCC-bound workers, handled with dignity.",
    href: "/recruitment",
    Emblem: DepartureEmblem,
    accentText: "text-laurel-lit",
    accentBg: "bg-laurel-lit",
    patrolColor: "var(--laurel-lit)",
    gradient: "from-[#10301f] to-ink",
  },
];

export function TwoArmSplit() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <p className="font-display text-caption uppercase tracking-[0.3em] text-mist">
          Two arms · one standard
        </p>
        <h2 className="mt-3 text-h2 uppercase tracking-tight text-paper">
          Choose your path
        </h2>
        <p className="mt-3 text-body text-mist">
          We serve two audiences. Pick the one that brought you here.
        </p>
      </Reveal>

      <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
        {ARMS.map((arm, i) => (
          <Reveal key={arm.href} delay={i * 0.08}>
            <Link
              href={arm.href}
              aria-label={`Enter ${arm.title}`}
              className="group mx-auto block w-full max-w-md rounded-sm focus-visible:outline-none hover-lift"
            >
              <ShieldFrame
                aspectClassName="aspect-[4/5]"
                patrolColor={arm.patrolColor}
                contentClassName={cn(
                  `bg-gradient-to-b ${arm.gradient}`,
                  arm.accentText === "text-hatari-blue"
                    ? "hover-accent-blue"
                    : "hover-accent-laurel"
                )}
              >
                {/* hover wash in the arm's accent */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 ${arm.accentBg} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.1]`}
                />
                <div className="relative flex h-full flex-col items-center px-10 pt-[16%] text-center">
                  <span
                    className={`flex h-16 w-16 items-center justify-center rounded-full border border-line ${arm.accentText} transition-transform duration-300 group-hover:-translate-y-1`}
                  >
                    <arm.Emblem className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl uppercase leading-tight tracking-wide text-paper">
                    {arm.title}
                  </h3>
                  <p className="mt-3 max-w-[24ch] text-sm text-mist">
                    {arm.promise}
                  </p>
                  <span
                    className={`mt-7 inline-flex items-center gap-2 font-display text-sm uppercase tracking-[0.2em] ${arm.accentText}`}
                  >
                    Enter
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                      →
                    </span>
                  </span>
                </div>
              </ShieldFrame>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
