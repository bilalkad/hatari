import Image from "next/image";
import { Logo } from "@/components/brand/Logo";
import { ShieldFrame } from "@/components/brand/ShieldFrame";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { securityIcons, categoryIcons } from "@/components/brand/icons";
import { services } from "@/content/services";
import { jobCategories } from "@/content/jobCategories";

// DEV-ONLY isolation board for the components/brand layer.
// Route: /dev — not linked from anywhere; remove before launch.

export default function BrandDev() {
  // JSX tags must be identifiers, so bind bracket-keyed icons to capitalised vars.
  const K9Icon = securityIcons["k9-units"];
  const ConsultIcon = securityIcons["security-consultancy"];
  const ConstructionIcon = categoryIcons["construction"];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <p className="font-display text-caption uppercase tracking-[0.3em] text-hatari-blue">
        components/brand · isolation board
      </p>

      {/* LOGO --------------------------------------------------------- */}
      <section className="mt-10 border-b border-line pb-12">
        <h2 className="text-h3 uppercase tracking-wide text-paper">Logo lockup</h2>
        <div className="mt-6 flex flex-wrap items-end gap-x-12 gap-y-8">
          <Logo size="sm" />
          <Logo size="md" />
          <Logo size="lg" />
          <div className="rounded-lg bg-paper px-5 py-4 text-ink">
            <Logo size="md" variant="mono" />
          </div>
          <Logo size="md" showText={false} />
        </div>
      </section>

      {/* SHIELDFRAME -------------------------------------------------- */}
      <section className="mt-12 border-b border-line pb-12">
        <h2 className="text-h3 uppercase tracking-wide text-paper">
          ShieldFrame
          <span className="ml-3 align-middle text-caption text-mist">
            clip + patrol perimeter (~6s)
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* hero art */}
          <figure>
            <ShieldFrame contentClassName="bg-ink">
              <Image
                src="/brand/hatari-logo.jpg"
                alt="Hatari shield"
                fill
                sizes="240px"
                className="scale-[1.15] object-cover"
              />
            </ShieldFrame>
            <figcaption className="mt-3 text-center text-caption uppercase tracking-widest text-mist">
              hero art
            </figcaption>
          </figure>

          {/* feature highlight with an icon */}
          <figure>
            <ShieldFrame contentClassName="bg-gradient-to-b from-steel to-ink">
              <div className="flex h-full w-full items-center justify-center">
                <K9Icon className="h-16 w-16 text-hatari-blue" />
              </div>
            </ShieldFrame>
            <figcaption className="mt-3 text-center text-caption uppercase tracking-widest text-mist">
              feature highlight
            </figcaption>
          </figure>

          {/* recruitment-tinted */}
          <figure>
            <ShieldFrame contentClassName="bg-gradient-to-b from-laurel/30 to-ink">
              <div className="flex h-full w-full items-center justify-center">
                <ConstructionIcon className="h-16 w-16 text-laurel-lit" />
              </div>
            </ShieldFrame>
            <figcaption className="mt-3 text-center text-caption uppercase tracking-widest text-mist">
              recruitment tint
            </figcaption>
          </figure>

          {/* patrol disabled, for comparison */}
          <figure>
            <ShieldFrame patrol={false} contentClassName="bg-char">
              <div className="flex h-full w-full items-center justify-center">
                <ConsultIcon className="h-16 w-16 text-mist" />
              </div>
            </ShieldFrame>
            <figcaption className="mt-3 text-center text-caption uppercase tracking-widest text-mist">
              patrol = false
            </figcaption>
          </figure>
        </div>
      </section>

      {/* EYEBROW + SECTIONHEADING ------------------------------------ */}
      <section className="mt-12 grid gap-10 border-b border-line pb-12 md:grid-cols-2">
        <div>
          <Eyebrow>Security Solutions</Eyebrow>
          <p className="mt-2 text-caption text-mist">Eyebrow · security (blue rule)</p>
          <div className="mt-8">
            <SectionHeading
              arm="security"
              eyebrow="East Africa"
              title="Vigilance without compromise"
              lead="Trained officers, K9 units and electronic security, backed by four decades on the ground."
            />
          </div>
        </div>
        <div>
          <Eyebrow arm="recruitment">Overseas Recruitment</Eyebrow>
          <p className="mt-2 text-caption text-mist">Eyebrow · recruitment (laurel rule)</p>
          <div className="mt-8">
            <SectionHeading
              arm="recruitment"
              eyebrow="Gulf placements"
              title="A licensed route to the GCC"
              lead="Honest, licensed external recruitment across domestic, hospitality, skilled and professional roles."
            />
          </div>
        </div>
      </section>

      {/* ICON SHEET -------------------------------------------------- */}
      <section className="mt-12">
        <h2 className="text-h3 uppercase tracking-wide text-paper">Custom icon sheet</h2>

        <p className="mt-6 font-display text-caption uppercase tracking-[0.25em] text-hatari-blue">
          Security services
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {services.map((svc) => {
            const Icon = securityIcons[svc.slug as keyof typeof securityIcons];
            return (
              <IconCell key={svc.slug} label={svc.title} accent="security">
                {Icon ? <Icon className="h-9 w-9" /> : null}
              </IconCell>
            );
          })}
        </div>

        <p className="mt-10 font-display text-caption uppercase tracking-[0.25em] text-laurel-lit">
          Job categories
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {jobCategories.map((cat) => {
            const Icon = categoryIcons[cat.slug as keyof typeof categoryIcons];
            return (
              <IconCell key={cat.slug} label={cat.title} accent="recruitment">
                {Icon ? <Icon className="h-9 w-9" /> : null}
              </IconCell>
            );
          })}
        </div>
      </section>

      <p className="mt-16 text-caption uppercase tracking-widest text-muted-foreground">
        Dev isolation board · /dev
      </p>
    </main>
  );
}

function IconCell({
  children,
  label,
  accent,
}: {
  children: React.ReactNode;
  label: string;
  accent: "security" | "recruitment";
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-line bg-card p-4 text-center">
      <span
        className={
          accent === "recruitment" ? "text-laurel-lit" : "text-hatari-blue"
        }
      >
        {children}
      </span>
      <span className="font-display text-[0.7rem] uppercase leading-tight tracking-wide text-mist">
        {label}
      </span>
    </div>
  );
}
