import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { RequestAGuardForm } from "@/components/forms/RequestAGuardForm";

export const metadata: Metadata = {
  title: "Request a Guard",
  description:
    "Tell us about your site and security needs. We assess, then quote — no template, no upsell.",
};

export default function RequestAGuardPage() {
  return (
    <main className="bg-ink">
      <section className="border-b border-line">
        <div className="mx-auto max-w-2xl px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <Eyebrow arm="security">Request a Guard</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 text-h1 uppercase leading-[0.95] tracking-tight text-paper">
              Tell us your security needs
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-body text-mist">
              Describe your site, risk profile, and what you need. Our operations
              team will assess and come back with a tailored quote — no templates,
              no guessing. Security is read, then deployed.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-16 sm:px-8 md:py-20">
        <Reveal>
          <RequestAGuardForm />
        </Reveal>
      </section>
    </main>
  );
}
