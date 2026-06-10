import * as React from "react";
import { cn } from "@/lib/utils";

export type Arm = "security" | "recruitment";

export type EyebrowProps = {
  children: React.ReactNode;
  /** Switches the rule colour: security = hatari-blue, recruitment = laurel. */
  arm?: Arm;
  /** "dark" (default) for ink sections, "light" for paper sections. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Uppercase condensed label preceded by a short accent rule.
 * Sits above section headings.
 */
export function Eyebrow({
  children,
  arm = "security",
  tone = "dark",
  className,
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-display text-caption font-semibold uppercase tracking-[0.3em]",
        tone === "light" ? "text-ink/60" : "text-mist",
        className
      )}
    >
      <span
        className={cn(
          "h-px w-8 shrink-0",
          arm === "recruitment" ? "bg-laurel-lit" : "bg-hatari-blue"
        )}
        aria-hidden="true"
      />
      {children}
    </p>
  );
}
