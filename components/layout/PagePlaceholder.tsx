import { SectionHeading } from "@/components/brand/SectionHeading";
import type { Arm } from "@/components/brand/Eyebrow";

// Temporary navigable stub so header/footer links resolve while the real
// sections are built in later steps. Replace per-route as each is implemented.
export function PagePlaceholder({
  arm = "security",
  eyebrow,
  title,
  lead,
}: {
  arm?: Arm;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-20 md:py-28">
      <SectionHeading arm={arm} eyebrow={eyebrow} title={title} lead={lead} />
      <p className="mt-10 text-caption uppercase tracking-widest text-muted-foreground">
        Placeholder · full section coming in a later step
      </p>
    </main>
  );
}
