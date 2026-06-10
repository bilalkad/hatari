import * as React from "react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="font-display text-caption uppercase tracking-[0.12em] text-[color:var(--field-text)]"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[color:var(--arm)]">
            *
          </span>
        )}
      </label>
      {hint && (
        <p className="text-xs text-[color:var(--field-text)] opacity-60">{hint}</p>
      )}
      {children}
      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-xs font-medium text-red-500"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/** Group wrapper for checkbox/radio sets, with an accessible legend + error. */
export function FieldGroup({
  legend,
  required,
  error,
  errorId,
  hint,
  children,
}: {
  legend: string;
  required?: boolean;
  error?: string;
  errorId?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="font-display text-caption uppercase tracking-[0.12em] text-[color:var(--field-text)]">
        {legend}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[color:var(--arm)]">
            *
          </span>
        )}
      </legend>
      {hint && (
        <p className="text-xs text-[color:var(--field-text)] opacity-60">{hint}</p>
      )}
      {children}
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </fieldset>
  );
}
