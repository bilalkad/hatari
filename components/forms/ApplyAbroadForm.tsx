"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  applyAbroadSchema,
  type ApplyAbroadFormInput,
  type ApplyAbroadFormData,
} from "@/lib/forms";
import { jobCategories } from "@/content/jobCategories";

export function ApplyAbroadForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [fileError, setFileError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<ApplyAbroadFormInput, unknown, ApplyAbroadFormData>({
    resolver: zodResolver(applyAbroadSchema),
    defaultValues: { phone: "+256" },
  });

  const selectedCategory = watch("jobCategory");

  const onSubmit = async (data: ApplyAbroadFormData) => {
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        if (v !== undefined && v !== null) {
          formData.append(k, v instanceof File ? v : String(v));
        }
      });

      const res = await fetch("/api/apply", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Submission failed");
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      console.error(e);
      alert("Submission failed. Please try again or message us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-laurel/40 bg-laurel/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-laurel" />
        <h2 className="mt-4 text-h3 uppercase tracking-wide text-ink">
          Application received
        </h2>
        <p className="mt-3 text-body text-ink/70">
          Thank you for applying. We&rsquo;ll review your details and contact you
          within 5 business days. In the meantime, you can reach our team directly:
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="tel:+256787287798"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-laurel px-6 py-3 font-display text-sm uppercase tracking-wide text-paper transition-colors hover:bg-laurel-lit"
          >
            Call +256-787-287798
          </a>
          <a
            href="https://wa.me/256702646621?text=I%20applied%20to%20work%20abroad%20and%20have%20questions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-paper/50 px-6 py-3 font-display text-sm uppercase tracking-wide text-ink transition-colors hover:bg-paper"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-2xl space-y-6"
    >
      {/* full name + phone */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Full name *
          </label>
          <input
            type="text"
            {...register("fullName")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.fullName
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle className="h-3 w-3" />
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Phone *
          </label>
          <input
            type="tel"
            {...register("phone")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.phone
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
            placeholder="+256 702 123456"
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle className="h-3 w-3" />
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* email + age */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Email *
          </label>
          <input
            type="email"
            {...register("email")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.email
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle className="h-3 w-3" />
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Age *
          </label>
          <input
            type="number"
            {...register("age", { valueAsNumber: true })}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.age
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
            placeholder="18"
          />
          {errors.age && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-red-600">
              <AlertCircle className="h-3 w-3" />
              {errors.age.message}
            </p>
          )}
        </div>
      </div>

      {/* gender + current location */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Gender *
          </label>
          <select
            {...register("gender")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.gender
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
          >
            <option value="">Select…</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Current location *
          </label>
          <input
            type="text"
            {...register("currentLocation")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.currentLocation
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
            placeholder="e.g. Kampala, Uganda"
          />
        </div>
      </div>

      {/* job category + specific role */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Job category *
          </label>
          <select
            {...register("jobCategory")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.jobCategory
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
          >
            <option value="">Select a category…</option>
            {jobCategories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.letter}. {c.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Specific role *
          </label>
          <input
            type="text"
            {...register("specificRole")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.specificRole
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
            placeholder={
              selectedCategory
                ? `e.g. ${
                    jobCategories.find((c) => c.slug === selectedCategory)
                      ?.roles[0] || ""
                  }`
                : "e.g. Housemaid, Electrician"
            }
          />
        </div>
      </div>

      {/* passport status + availability */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Passport status *
          </label>
          <select
            {...register("passportStatus")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.passportStatus
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
          >
            <option value="">Select…</option>
            <option value="yes">I have a passport</option>
            <option value="applied">I&apos;ve applied for one</option>
            <option value="none">I don&apos;t have one</option>
          </select>
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-ink">
            Availability *
          </label>
          <input
            type="text"
            {...register("availability")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
              errors.availability
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
            )}
            placeholder="e.g. 1 month notice"
          />
        </div>
      </div>

      {/* experience */}
      <div>
        <label className="block font-display text-sm uppercase tracking-wide text-ink">
          Work experience *
        </label>
        <textarea
          {...register("experience")}
          className={cn(
            "mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
            errors.experience
              ? "border-red-500/50 ring-1 ring-red-500/20"
              : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
          )}
          placeholder="Tell us about your work history and experience in your chosen field"
          rows={4}
        />
        {errors.experience && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-red-600">
            <AlertCircle className="h-3 w-3" />
            {errors.experience.message}
          </p>
        )}
      </div>

      {/* CV upload */}
      <div>
        <label className="block font-display text-sm uppercase tracking-wide text-ink">
          CV (optional)
        </label>
        <Controller
          name="cvUpload"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              value={undefined}
              type="file"
              accept=".pdf"
              onChange={(e) => {
                const file = e.target.files?.[0];
                field.onChange(file);
                if (file && file.size > 5 * 1024 * 1024) {
                  setFileError("File must be under 5MB");
                } else {
                  setFileError(null);
                }
              }}
              className={cn(
                "mt-2 block w-full rounded-lg border bg-white px-4 py-2.5 text-ink outline-none transition-colors",
                fileError || errors.cvUpload
                  ? "border-red-500/50 ring-1 ring-red-500/20"
                  : "border-ink/10 focus:border-laurel focus:ring-1 focus:ring-laurel/30"
              )}
            />
          )}
        />
        {(fileError || errors.cvUpload) && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-red-600">
            <AlertCircle className="h-3 w-3" />
            {fileError || errors.cvUpload?.message}
          </p>
        )}
      </div>

      {/* submit + whatsapp shortcut */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          disabled={isSubmitting}
          variant="gold"
          size="lg"
          className="sm:order-2"
        >
          {isSubmitting ? "Submitting…" : "Submit application"}
        </Button>
        <a
          href="https://wa.me/256702646621?text=Hi%20Hatari%2C%20I%27m%20interested%20in%20working%20abroad.%20Can%20you%20tell%20me%20more%3F"
          target="_blank"
          rel="noopener noreferrer"
          className="text-center font-display text-sm uppercase tracking-widest text-laurel transition-colors hover:text-laurel-lit"
        >
          or message us on WhatsApp →
        </a>
      </div>
    </form>
  );
}
