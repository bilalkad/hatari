import { z } from "zod";

// Option sets shared by schemas and form selects.
export const JOB_CATEGORIES = [
  "domestic",
  "hospitality",
  "cleaning",
  "security-support",
  "construction",
  "logistics",
  "skilled",
  "professional-admin",
] as const;

export const SERVICE_SLUGS = [
  "manned-guarding",
  "k9-units",
  "electronic-security",
  "security-consultancy",
  "vip-retail-protection",
] as const;

const phone = z
  .string()
  .trim()
  .min(7, "Enter a phone number we can reach you on")
  .regex(/^[+()\-\s0-9]{7,20}$/, "Enter a phone number we can reach you on");

const optionalEmail = z
  .string()
  .trim()
  .email("Enter a valid email, or leave it blank")
  .optional()
  .or(z.literal(""));

// ---- A) Apply to Work Abroad ----
export const applySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  phone,
  email: optionalEmail,
  age: z.coerce
    .number()
    .int("Enter your age in years")
    .min(18, "You need to be at least 18")
    .max(70, "Enter a valid age"),
  gender: z.enum(["female", "male", "other", "prefer-not"], {
    message: "Select an option",
  }),
  currentLocation: z.string().trim().min(2, "Where are you currently based?"),
  jobCategory: z.enum(JOB_CATEGORIES, { message: "Choose a job category" }),
  specificRole: z.string().trim().min(2, "Which role are you after?"),
  passportStatus: z.enum(["yes", "applied", "none"], {
    message: "Tell us your passport status",
  }),
  experience: z.string().trim().max(1200).optional().or(z.literal("")),
  availability: z.enum(
    ["immediately", "within-1-month", "within-3-months", "flexible"],
    { message: "Select your availability" }
  ),
  cvName: z.string().optional(),
});
export type ApplyInput = z.input<typeof applySchema>;
export type ApplyValues = z.output<typeof applySchema>;

// ---- B) Request a Guard (security quote) ----
export const quoteSchema = z.object({
  organisation: z.string().trim().min(2, "Enter your organisation name"),
  contactPerson: z.string().trim().min(2, "Who should we speak to?"),
  phone,
  email: optionalEmail,
  siteType: z.enum(
    ["enterprise", "government", "residential", "retail", "event"],
    { message: "Select the type of site" }
  ),
  services: z
    .array(z.enum(SERVICE_SLUGS))
    .min(1, "Select at least one service you need"),
  guards: z.coerce
    .number()
    .int("Enter a whole number of guards")
    .min(1, "Enter how many guards you need")
    .max(500, "That's a lot — call us to scope it"),
  armed: z.enum(["unarmed", "armed", "either"], {
    message: "Choose armed, unarmed, or either",
  }),
  k9: z.boolean().optional().default(false),
  location: z.string().trim().min(2, "Where is the site?"),
  startDate: z.string().trim().min(1, "Tell us when you need cover to start"),
  threatContext: z.string().trim().max(1500).optional().or(z.literal("")),
});
export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteValues = z.output<typeof quoteSchema>;

// ---- E) Contact ----
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().trim().email("Enter an email we can reply to"),
  phone: phone.optional().or(z.literal("")),
  message: z.string().trim().min(10, "A line or two about how we can help"),
});
export type ContactValues = z.infer<typeof contactSchema>;
