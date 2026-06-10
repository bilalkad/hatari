import Link from "next/link";
import { Phone } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M16.04 4c-6.63 0-12 5.37-12 12 0 2.11.55 4.17 1.6 5.98L4 28l6.2-1.62a11.96 11.96 0 0 0 5.84 1.5h.01c6.62 0 12-5.37 12-12s-5.38-12-12.01-12Zm0 21.9a9.9 9.9 0 0 1-5.06-1.38l-.36-.22-3.68.96.98-3.59-.24-.37a9.86 9.86 0 0 1-1.51-5.3c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.04 7.01 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.48-4.45 9.93-9.92 9.93Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_120%_at_50%_0%,rgba(16,146,212,0.12),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 md:py-24">
        <Reveal>
          <p className="font-display text-caption uppercase tracking-[0.3em] text-hatari-blue">
            On watch, around the clock
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-h2 uppercase tracking-tight text-paper">
            Talk to our operations desk
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body text-mist">
            Tell us the site and the risk. We&rsquo;ll come back with a plan, not a
            template.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button asChild variant="gold" size="lg">
              <Link href="/request-a-guard">Request a quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="tel:+256787287798" className="gap-2">
                <Phone className="h-4 w-4 text-hatari-blue" />
                <span className="tabular">+256-787-287798</span>
              </a>
            </Button>
            <Button asChild variant="laurel" size="lg">
              <a
                href="https://wa.me/256702646621"
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <WhatsAppGlyph className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
