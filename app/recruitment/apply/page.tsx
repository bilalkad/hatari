import type { Metadata } from "next";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { ApplyAbroadForm } from "@/components/forms/ApplyAbroadForm";

export const metadata: Metadata = {
  title: "Apply to Work Abroad",
  description:
    "Register to apply for work in the GCC. Hatari is a licensed external labour-export company — honest placement, proper documentation, no shortcuts.",
};

export default function ApplyAbroadPage() {
  return (
    <main className="bg-paper text-ink">
      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-2xl px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <Eyebrow arm="recruitment" tone="light">
              Apply to Work Abroad
            </Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-5 text-h1 uppercase leading-[0.95] tracking-tight text-ink">
              Register with Hatari
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-body text-ink/70">
              Fill in the form below to register your details and express your
              interest in working abroad. We&rsquo;ll screen your information,
              match you to real vacancies, and handle your documentation
              properly — no shortcuts, no hidden fees.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-16 sm:px-8 md:py-20">
        <Reveal>
          <ApplyAbroadForm />
        </Reveal>
      </section>
    </main>
  );
}
