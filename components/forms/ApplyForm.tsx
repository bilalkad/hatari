"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { applySchema, type ApplyInput, type ApplyValues } from "@/lib/schemas";
import { jobCategories } from "@/content/jobCategories";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/forms/FormParts";

const WA_NUMBER = "256702646621";

function WaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M16.04 4c-6.63 0-12 5.37-12 12 0 2.11.55 4.17 1.6 5.98L4 28l6.2-1.62a11.96 11.96 0 0 0 5.84 1.5h.01c6.62 0 12-5.37 12-12s-5.38-12-12.01-12Zm0 21.9a9.9 9.9 0 0 1-5.06-1.38l-.36-.22-3.68.96.98-3.59-.24-.37a9.86 9.86 0 0 1-1.51-5.3c0-5.47 4.45-9.92 9.93-9.92 5.46 0 9.91 4.45 9.91 9.93 0 5.48-4.45 9.93-9.92 9.93Z" />
    </svg>
  );
}

export function ApplyForm() {
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplyInput, unknown, ApplyValues>({
    resolver: zodResolver(applySchema),
    defaultValues: { phone: "+256 " },
  });

  const [done, setDone] = React.useState(false);
  const [cvName, setCvName] = React.useState<string>();
  const [serverError, setServerError] = React.useState<string | null>(null);

  function waHref() {
    const v = getValues();
    const msg =
      `Hello Hatari, I'd like to apply to work abroad.\n` +
      `Name: ${v.fullName || "—"}\n` +
      `Category: ${v.jobCategory || "—"}\n` +
      `Role: ${v.specificRole || "—"}`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  async function onSubmit(values: ApplyValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, cvName }),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setServerError(
        "We couldn't send that just now. Please message us on WhatsApp or call instead."
      );
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-laurel/30 bg-white p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-laurel/10 text-laurel">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
            <path d="M5 12.5 L10 17.5 L19 6.5" />
          </svg>
        </div>
        <h3 className="mt-5 text-h3 uppercase tracking-wide text-ink">
          Application received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-body text-ink/70">
          Thank you. Our recruitment desk will review your details and contact you
          on the number you gave. If you&rsquo;d like to reach us sooner, message us
          on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="laurel" size="lg">
            <a href={waHref()} target="_blank" rel="noopener noreferrer">
              <WaIcon className="h-4 w-4" /> Message on WhatsApp
            </a>
          </Button>
          <button
            type="button"
            onClick={() => {
              reset({ phone: "+256 " });
              setCvName(undefined);
              setDone(false);
            }}
            className="font-display text-caption uppercase tracking-[0.2em] text-laurel hover:text-laurel-lit"
          >
            Submit another →
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="form-light rounded-2xl border border-ink/10 bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" required error={errors.fullName?.message}>
          <input
            id="fullName"
            className="field-input"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
        </Field>

        <Field label="Phone" htmlFor="phone" required hint="A number we can reach you on" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            className="field-input"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
        </Field>

        <Field label="Email (optional)" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            className="field-input"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>

        <Field label="Age" htmlFor="age" required error={errors.age?.message}>
          <input
            id="age"
            type="number"
            min={18}
            max={70}
            className="field-input"
            aria-invalid={!!errors.age}
            aria-describedby={errors.age ? "age-error" : undefined}
            {...register("age")}
          />
        </Field>

        <Field label="Gender" htmlFor="gender" required error={errors.gender?.message}>
          <select id="gender" className="field-input" defaultValue="" aria-invalid={!!errors.gender} {...register("gender")}>
            <option value="" disabled>Select…</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
            <option value="prefer-not">Prefer not to say</option>
          </select>
        </Field>

        <Field label="Current location" htmlFor="currentLocation" required error={errors.currentLocation?.message}>
          <input
            id="currentLocation"
            className="field-input"
            placeholder="District / town"
            aria-invalid={!!errors.currentLocation}
            aria-describedby={errors.currentLocation ? "currentLocation-error" : undefined}
            {...register("currentLocation")}
          />
        </Field>

        <Field label="Desired job category" htmlFor="jobCategory" required error={errors.jobCategory?.message}>
          <select id="jobCategory" className="field-input" defaultValue="" aria-invalid={!!errors.jobCategory} {...register("jobCategory")}>
            <option value="" disabled>Select a category…</option>
            {jobCategories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.letter} · {c.title}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Specific role" htmlFor="specificRole" required hint="e.g. housekeeper, welder, waiter" error={errors.specificRole?.message}>
          <input
            id="specificRole"
            className="field-input"
            aria-invalid={!!errors.specificRole}
            aria-describedby={errors.specificRole ? "specificRole-error" : undefined}
            {...register("specificRole")}
          />
        </Field>

        <Field label="Passport status" htmlFor="passportStatus" required error={errors.passportStatus?.message}>
          <select id="passportStatus" className="field-input" defaultValue="" aria-invalid={!!errors.passportStatus} {...register("passportStatus")}>
            <option value="" disabled>Select…</option>
            <option value="yes">I have a valid passport</option>
            <option value="applied">Applied / in process</option>
            <option value="none">No passport yet</option>
          </select>
        </Field>

        <Field label="Availability" htmlFor="availability" required error={errors.availability?.message}>
          <select id="availability" className="field-input" defaultValue="" aria-invalid={!!errors.availability} {...register("availability")}>
            <option value="" disabled>Select…</option>
            <option value="immediately">Immediately</option>
            <option value="within-1-month">Within 1 month</option>
            <option value="within-3-months">Within 3 months</option>
            <option value="flexible">Flexible</option>
          </select>
        </Field>

        <Field className="sm:col-span-2" label="Experience (optional)" htmlFor="experience" hint="Roles, employers, years — anything relevant" error={errors.experience?.message}>
          <textarea
            id="experience"
            rows={4}
            className="field-input resize-y"
            {...register("experience")}
          />
        </Field>

        <Field className="sm:col-span-2" label="CV / résumé (optional)" htmlFor="cv" hint="PDF or document — upload completes once our backend is connected">
          <input
            id="cv"
            type="file"
            accept=".pdf,.doc,.docx,image/*"
            className="field-input file:mr-3 file:rounded file:border-0 file:bg-laurel/10 file:px-3 file:py-1 file:text-laurel"
            onChange={(e) => setCvName(e.target.files?.[0]?.name)}
          />
          {cvName && (
            <p className="text-xs text-ink/60">Selected: {cvName}</p>
          )}
        </Field>
      </div>

      {serverError && (
        <p role="alert" className="mt-5 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-600">
          {serverError}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Submit application"}
        </Button>
        <a
          href={waHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-laurel transition-colors hover:text-laurel-lit"
        >
          <WaIcon className="h-4 w-4" />
          or message us on WhatsApp
        </a>
      </div>
    </form>
  );
}
