"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { quoteSchema, type QuoteInput, type QuoteValues } from "@/lib/schemas";
import { services } from "@/content/services";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/forms/FormParts";

export function RequestGuardForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput, unknown, QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { phone: "+256 ", services: [], k9: false },
  });

  const [done, setDone] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  async function onSubmit(values: QuoteValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setServerError(
        "We couldn't send that just now. Please call our operations desk on +256-787-287798."
      );
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-hatari-blue/30 bg-char p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-hatari-blue/10 text-hatari-blue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
            <path d="M5 12.5 L10 17.5 L19 6.5" />
          </svg>
        </div>
        <h3 className="mt-5 text-h3 uppercase tracking-wide text-paper">
          Request received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-body text-mist">
          Thank you. Our operations desk will review the site details and come back
          to arrange a survey — we scope every deployment to the risk, not over the
          phone.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="outline" size="lg">
            <a href="tel:+256787287798" className="tabular">+256-787-287798</a>
          </Button>
          <button
            type="button"
            onClick={() => {
              reset({ phone: "+256 ", services: [], k9: false });
              setDone(false);
            }}
            className="font-display text-caption uppercase tracking-[0.2em] text-hatari-blue hover:text-paper"
          >
            New request →
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="form-dark rounded-2xl border border-line bg-char p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Organisation" htmlFor="organisation" required error={errors.organisation?.message}>
          <input id="organisation" className="field-input" autoComplete="organization" aria-invalid={!!errors.organisation} aria-describedby={errors.organisation ? "organisation-error" : undefined} {...register("organisation")} />
        </Field>

        <Field label="Contact person" htmlFor="contactPerson" required error={errors.contactPerson?.message}>
          <input id="contactPerson" className="field-input" autoComplete="name" aria-invalid={!!errors.contactPerson} aria-describedby={errors.contactPerson ? "contactPerson-error" : undefined} {...register("contactPerson")} />
        </Field>

        <Field label="Phone" htmlFor="phone" required hint="A number we can reach you on" error={errors.phone?.message}>
          <input id="phone" type="tel" className="field-input" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} {...register("phone")} />
        </Field>

        <Field label="Email (optional)" htmlFor="email" error={errors.email?.message}>
          <input id="email" type="email" className="field-input" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
        </Field>

        <Field label="Site type" htmlFor="siteType" required error={errors.siteType?.message}>
          <select id="siteType" className="field-input" defaultValue="" aria-invalid={!!errors.siteType} {...register("siteType")}>
            <option value="" disabled>Select…</option>
            <option value="enterprise">Enterprise</option>
            <option value="government">Government facility</option>
            <option value="residential">Residential</option>
            <option value="retail">Retail</option>
            <option value="event">Event</option>
          </select>
        </Field>

        <Field label="Number of guards" htmlFor="guards" required error={errors.guards?.message}>
          <input id="guards" type="number" min={1} className="field-input" aria-invalid={!!errors.guards} aria-describedby={errors.guards ? "guards-error" : undefined} {...register("guards")} />
        </Field>

        <FieldGroup
          legend="Services needed"
          required
          hint="Select all that apply"
          error={errors.services?.message}
          errorId="services-error"
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {services.map((s) => (
              <label key={s.slug} className="flex items-center gap-2.5 rounded-lg border border-line bg-ink px-3 py-2.5 text-sm text-mist">
                <input type="checkbox" value={s.slug} className="h-4 w-4 accent-[#1092D4]" {...register("services")} />
                {s.title}
              </label>
            ))}
          </div>
        </FieldGroup>

        <Field label="Armed or unarmed" htmlFor="armed" required error={errors.armed?.message}>
          <select id="armed" className="field-input" defaultValue="" aria-invalid={!!errors.armed} {...register("armed")}>
            <option value="" disabled>Select…</option>
            <option value="unarmed">Unarmed</option>
            <option value="armed">Armed</option>
            <option value="either">Either — advise us</option>
          </select>
        </Field>

        <Field label="Location" htmlFor="location" required error={errors.location?.message}>
          <input id="location" className="field-input" placeholder="District / town / site" aria-invalid={!!errors.location} aria-describedby={errors.location ? "location-error" : undefined} {...register("location")} />
        </Field>

        <Field label="Start date" htmlFor="startDate" required error={errors.startDate?.message}>
          <input id="startDate" type="date" className="field-input" aria-invalid={!!errors.startDate} aria-describedby={errors.startDate ? "startDate-error" : undefined} {...register("startDate")} />
        </Field>

        <label className="flex items-center gap-3 self-end rounded-lg border border-line bg-ink px-3 py-3 text-sm text-mist">
          <input type="checkbox" className="h-4 w-4 accent-[#1092D4]" {...register("k9")} />
          K9 unit needed
        </label>

        <Field className="sm:col-span-2" label="Brief threat context (optional)" htmlFor="threatContext" hint="What are you protecting against? Any incidents or concerns?" error={errors.threatContext?.message}>
          <textarea id="threatContext" rows={4} className="field-input resize-y" {...register("threatContext")} />
        </Field>
      </div>

      {serverError && (
        <p role="alert" className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {serverError}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Request a quote"}
        </Button>
        <a href="tel:+256787287798" className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-hatari-blue transition-colors hover:text-paper">
          or call operations · <span className="tabular">+256-787-287798</span>
        </a>
      </div>
    </form>
  );
}
