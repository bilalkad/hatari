import * as React from "react";
import { cn } from "@/lib/utils";
import { Eyebrow, type Arm } from "./Eyebrow";

export type SectionHeadingProps = {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  lead?: React.ReactNode;
  /** Switches the accent token: "security" = blue, "recruitment" = laurel. */
  arm?: Arm;
  align?: "left" | "center";
  /** Heading level for correct document outline. */
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/**
 * Section header: optional eyebrow + display heading + optional lead paragraph.
 * The `arm` prop quietly shifts the accent so the security and recruitment
 * arms feel different without being labelled.
 */
export function SectionHeading({
  title,
  eyebrow,
  lead,
  arm = "security",
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <Eyebrow arm={arm} className={centered ? "justify-center" : undefined}>
          {eyebrow}
        </Eyebrow>
      )}

      <Tag
        className={cn(
          "text-h2 uppercase tracking-tight text-paper",
          // accent underline cue keyed to the arm
          "relative"
        )}
      >
        {title}
      </Tag>

      <span
        aria-hidden="true"
        className={cn(
          "h-0.5 w-12 rounded-full",
          centered && "mx-auto",
          arm === "recruitment" ? "bg-laurel-lit" : "bg-hatari-blue"
        )}
      />

      {lead && (
        <p
          className={cn(
            "max-w-2xl text-body text-mist",
            centered && "mx-auto"
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
