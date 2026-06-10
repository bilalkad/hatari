"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  requestAGuardSchema,
  type RequestAGuardFormInput,
  type RequestAGuardFormData,
} from "@/lib/forms";
import { services } from "@/content/services";

export function RequestAGuardForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestAGuardFormInput, unknown, RequestAGuardFormData>({
    resolver: zodResolver(requestAGuardSchema),
  });

  const onSubmit = async (data: RequestAGuardFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      console.error(e);
      alert("Submission failed. Please try again or call +256-787-287798.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-hatari-blue/40 bg-hatari-blue/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-hatari-blue" />
        <h2 className="mt-4 text-h3 uppercase tracking-wide text-paper">
          Quote request received
        </h2>
        <p className="mt-3 text-body text-mist">
          Thank you for your inquiry. Our operations team will assess your site and
          contact you within 2 business days with a tailored quote and next steps.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="tel:+256787287798"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-hatari-blue px-6 py-3 font-display text-sm uppercase tracking-wide text-paper transition-colors hover:bg-blue-deep"
          >
            Call +256-787-287798
          </a>
          <a
            href="https://wa.me/256702646621?text=I%20submitted%20a%20quote%20request%20and%20have%20questions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-hatari-blue/30 px-6 py-3 font-display text-sm uppercase tracking-wide text-hatari-blue transition-colors hover:border-hatari-blue hover:bg-hatari-blue/5"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-2xl space-y-6">
      {/* organisation + contact person */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-paper">
            Organisation *
          </label>
          <input
            type="text"
            {...register("organisation")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors placeholder-mist/40",
              errors.organisation
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
            )}
            placeholder="Your organisation"
          />
          {errors.organisation && (
            <p className="mt-1 flex items-center gap-1.5 text-xs text-red-400">
              <AlertCircle className="h-3 w-3" />
              {errors.organisation.message}
            </p>
          )}
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-paper">
            Contact person *
          </label>
          <input
            type="text"
            {...register("contactPerson")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors placeholder-mist/40",
              errors.contactPerson
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
            )}
            placeholder="Your name"
          />
        </div>
      </div>

      {/* phone + email */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-paper">
            Phone *
          </label>
          <input
            type="tel"
            {...register("phone")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors placeholder-mist/40",
              errors.phone
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
            )}
            placeholder="Enter a phone number we can reach you on"
          />
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-paper">
            Email *
          </label>
          <input
            type="email"
            {...register("email")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors placeholder-mist/40",
              errors.email
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
            )}
            placeholder="your@organisation.com"
          />
        </div>
      </div>

      {/* site type */}
      <div>
        <label className="block font-display text-sm uppercase tracking-wide text-paper">
          Site type *
        </label>
        <select
          {...register("siteType")}
          className={cn(
            "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors",
            errors.siteType
              ? "border-red-500/50 ring-1 ring-red-500/20"
              : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
          )}
        >
          <option value="">Select a site type…</option>
          <option value="enterprise">Enterprise / Commercial</option>
          <option value="government">Government facility</option>
          <option value="residential">Residential / Housing</option>
          <option value="retail">Retail / Store</option>
          <option value="event">Event / Temporary</option>
        </select>
      </div>

      {/* services (multi-select) */}
      <div>
        <label className="block font-display text-sm uppercase tracking-wide text-paper">
          Services needed * (select at least one)
        </label>
        <div className="mt-3 space-y-2">
          {services.map((svc) => (
            <label key={svc.slug} className="flex items-center gap-3">
              <input
                type="checkbox"
                value={svc.slug}
                {...register("services")}
                className="h-4 w-4 rounded border-line text-hatari-blue accent-hatari-blue"
              />
              <span className="text-sm text-paper">{svc.title}</span>
            </label>
          ))}
        </div>
        {errors.services && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
            <AlertCircle className="h-3 w-3" />
            {errors.services.message}
          </p>
        )}
      </div>

      {/* number of guards + armed status */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-paper">
            Number of guards *
          </label>
          <input
            type="number"
            {...register("numberOfGuards", { valueAsNumber: true })}
            className={cn(
              "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors placeholder-mist/40",
              errors.numberOfGuards
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
            )}
            placeholder="1"
          />
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-paper">
            Armed or unarmed? *
          </label>
          <select
            {...register("armedStatus")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors",
              errors.armedStatus
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
            )}
          >
            <option value="">Select…</option>
            <option value="armed">Armed</option>
            <option value="unarmed">Unarmed</option>
            <option value="mixed">Mixed (some armed, some unarmed)</option>
          </select>
        </div>
      </div>

      {/* K9 + location */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register("k9Needed")}
              className="h-4 w-4 rounded border-line text-hatari-blue accent-hatari-blue"
            />
            <span className="font-display text-sm uppercase tracking-wide text-paper">
              K9 units needed?
            </span>
          </label>
        </div>

        <div>
          <label className="block font-display text-sm uppercase tracking-wide text-paper">
            Location *
          </label>
          <input
            type="text"
            {...register("location")}
            className={cn(
              "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors placeholder-mist/40",
              errors.location
                ? "border-red-500/50 ring-1 ring-red-500/20"
                : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
            )}
            placeholder="e.g. Kampala, Nairobi"
          />
        </div>
      </div>

      {/* start date */}
      <div>
        <label className="block font-display text-sm uppercase tracking-wide text-paper">
          Start date *
        </label>
        <input
          type="datetime-local"
          {...register("startDate")}
          className={cn(
            "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors",
            errors.startDate
              ? "border-red-500/50 ring-1 ring-red-500/20"
              : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
          )}
        />
      </div>

      {/* threat context */}
      <div>
        <label className="block font-display text-sm uppercase tracking-wide text-paper">
          Brief threat context *
        </label>
        <textarea
          {...register("threatContext")}
          className={cn(
            "mt-2 w-full rounded-lg border bg-char px-4 py-2.5 text-paper outline-none transition-colors placeholder-mist/40",
            errors.threatContext
              ? "border-red-500/50 ring-1 ring-red-500/20"
              : "border-line focus:border-hatari-blue focus:ring-1 focus:ring-hatari-blue/30"
          )}
          placeholder="Describe the security context: location, hours, volume of people/assets, current threats or concerns"
          rows={4}
        />
        {errors.threatContext && (
          <p className="mt-1 flex items-center gap-1.5 text-xs text-red-400">
            <AlertCircle className="h-3 w-3" />
            {errors.threatContext.message}
          </p>
        )}
      </div>

      {/* submit */}
      <div className="flex flex-col gap-3">
        <Button
          type="submit"
          disabled={isSubmitting}
          variant="gold"
          size="lg"
        >
          {isSubmitting ? "Submitting…" : "Request a quote"}
        </Button>
        <p className="text-center text-caption text-mist">
          Or call us directly:{" "}
          <a
            href="tel:+256787287798"
            className="text-hatari-blue transition-colors hover:text-gold"
          >
            +256-787-287798
          </a>
        </p>
      </div>
    </form>
  );
}
