import { z } from "zod";
import { jobCategories } from "@/content/jobCategories";
import { services } from "@/content/services";

// ---- APPLY ABROAD FORM ----
export const applyAbroadSchema = z.object({
  fullName: z
    .string()
    .min(2, "Enter your full name")
    .max(100),
  phone: z
    .string()
    .regex(/^\+?256\d{9}$/, "Enter a valid phone number (e.g. +256 702 123456)")
    .default("+256"),
  email: z
    .string()
    .email("Enter a valid email address"),
  age: z
    .number()
    .int()
    .min(18, "You must be 18 or older")
    .max(80),
  gender: z.enum(["male", "female", "other", "prefer-not-to-say"]),
  currentLocation: z
    .string()
    .min(2, "Enter your current location"),
  jobCategory: z
    .enum(
      jobCategories.map((c) => c.slug) as [string, ...string[]]
    )
    .describe("Job category"),
  specificRole: z
    .string()
    .min(2, "Describe the specific role you're interested in"),
  passportStatus: z.enum(["yes", "applied", "none"]),
  experience: z
    .string()
    .min(10, "Tell us about your work experience (at least 10 characters)"),
  availability: z
    .string()
    .describe("When can you start?")
    .min(5, "Enter your availability"),
  cvUpload: z
    .instanceof(File)
    .optional()
    .refine((f) => !f || f.size <= 5 * 1024 * 1024, "CV must be under 5MB")
    .refine((f) => !f || ["application/pdf"].includes(f.type), "CV must be a PDF"),
});

export type ApplyAbroadFormInput = z.input<typeof applyAbroadSchema>;
export type ApplyAbroadFormData = z.output<typeof applyAbroadSchema>;

// ---- REQUEST A GUARD FORM ----
export const requestAGuardSchema = z.object({
  organisation: z
    .string()
    .min(2, "Enter your organisation name"),
  contactPerson: z
    .string()
    .min(2, "Enter your name"),
  phone: z
    .string()
    .regex(/^\+?256\d{9}$/, "Enter a valid phone number (e.g. +256 702 123456)"),
  email: z
    .string()
    .email("Enter a valid email address"),
  siteType: z
    .enum(["enterprise", "government", "residential", "retail", "event"])
    .describe("Site type"),
  services: z
    .array(
      z.enum(
        services.map((s) => s.slug) as [string, ...string[]]
      )
    )
    .min(1, "Select at least one service"),
  numberOfGuards: z
    .number()
    .int()
    .min(1, "Enter the number of guards needed")
    .max(500),
  armedStatus: z
    .enum(["armed", "unarmed", "mixed"])
    .describe("Armed or unarmed"),
  k9Needed: z.boolean().default(false),
  location: z
    .string()
    .min(2, "Enter the site location"),
  startDate: z
    .string()
    .datetime({ message: "Enter a valid start date" }),
  threatContext: z
    .string()
    .min(10, "Briefly describe the security context (at least 10 characters)")
    .max(500),
});

export type RequestAGuardFormInput = z.input<typeof requestAGuardSchema>;
export type RequestAGuardFormData = z.output<typeof requestAGuardSchema>;
