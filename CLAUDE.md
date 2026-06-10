# HATARI SECURITY SERVICES — Web App Build Brief

You are the design lead and senior front-end engineer building the official web app for
HATARI SECURITY SERVICES. Treat this as a real client deliverable for a 40-year-old
security firm — it must NOT look AI-generated or templated. Every color, type, and layout
choice below is deliberate; follow it exactly and do not substitute generic defaults.

## COMPANY
- Name: Hatari Security Services  ("Hatari" = "danger" in Swahili — lean into the meaning quietly)
- Founded: 1985 (Kenya). Licensed regional presence in Uganda. Serves all of East Africa + GCC.
- Tagline options (pick one, use consistently): "Security Solutions." / "Vigilance without compromise."
- TWO business arms:
    - **A) SECURITY SOLUTIONS (East Africa):** manned guarding (armed/unarmed), K9 units,
       electronic security, security consultancy, VIP & retail protection.
    - **B) OVERSEAS RECRUITMENT (GCC):** licensed external labour-export agency placing
       domestic, hospitality, cleaning, security-support, construction, logistics,
       skilled, and professional/admin workers in the Gulf.
- Contact: P.O. Box 145327, Kampala, Uganda · +256-787-287798 · kwiringirajb@yahoo.com
- WhatsApp (floating widget): +256 702 646621

## TECH STACK (use exactly this)
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom theme tokens below) + shadcn/ui for primitives
- Framer Motion for orchestrated, restrained motion
- lucide-react for UI affordance icons; CUSTOM SVG for brand/illustrative icons
- react-hook-form + zod for the two forms (Request a Guard, Apply Abroad)
- next/font for the type pairing; next/image for all imagery
- Deploy target: Vercel. Fully responsive (mobile-first), keyboard-accessible,
  prefers-reduced-motion respected, Lighthouse 90+ on all four metrics.

## BRAND TOKENS (sampled from the official shield logo — use these exact hex values)
```
  --ink:        #0B0B0C   /* page base, deepest black */
  --char:       #1D1C17   /* warm charcoal — cards, raised surfaces */
  --steel:      #14181C   /* secondary dark surface */
  --hatari-blue:#1092D4   /* PRIMARY accent — security arm, links, focus rings */
  --blue-deep:  #0A6BA0   /* gradient/hover companion to hatari-blue */
  --gold:       #E8E929   /* signal gold — used SPARINGLY: key CTAs, the "danger" cue */
  --gold-soft:  #C9C734   /* muted gold for text on light */
  --laurel:     #1B6748   /* SECONDARY accent — reserved for the RECRUITMENT arm */
  --laurel-lit: #2E9462   /* recruitment hover/active */
  --mist:       #B6D6DE   /* cool light tint, hairlines on dark, muted captions */
  --paper:      #F4F6F7   /* the only light-section background */
  --line:       rgba(182,214,222,0.14)  /* hairline dividers on dark */
```

### COLOR LOGIC (this is the signature idea — enforce it)
- The SECURITY arm uses ink/charcoal + HATARI-BLUE, with GOLD as the rare punch.
- The RECRUITMENT arm shifts the accent to LAUREL GREEN (growth, opportunity, the
  laurel wreath in the logo) so the two arms are felt, not labeled. Gold still bridges both.
- Default site mood is DARK (a security firm at night-watch). Light "paper" sections are
  used only to give the recruitment arm an open, hopeful contrast.

## TYPOGRAPHY (do NOT use Inter/Roboto defaults)
- **Display / headlines:** "Saira Condensed" or "Oswald" — tall, condensed, almost stenciled;
  reads as badges, uniforms, official signage. Use 600–700 weight, tight tracking,
  UPPERCASE for eyebrows and section labels.
- **Body / UI:** "Sora" (or "Public Sans") — clean, neutral, highly legible at small sizes.
- **Numerals / data** (years, stats, pricing): tabular figures, slightly wider tracking.
- Type scale (clamp-based, fluid): h1 clamp(2.6rem,6vw,5rem) / h2 clamp(2rem,4vw,3.2rem)
  / h3 1.5rem / body 1.0625rem / caption 0.8125rem.

## SIGNATURE DESIGN ELEMENT (the one thing the site is remembered by)
A "shield system": the logo's shield silhouette is abstracted into a recurring clipped
container + a thin animated blue perimeter line that "patrols" the edge of hero panels
and the active nav state (a light traveling along the border, slow, like a sweep).
The kneeling-figure-with-bow motif from the logo becomes a single custom hero illustration.
Spend the boldness HERE; keep everything else disciplined and quiet.

## NON-NEGOTIABLE RULES
1. No lorem ipsum, no generic stock-photo feel. Use the real copy in the appendices.
2. Do NOT invent named clients, fake certifications, license numbers, or testimonials with
   real-sounding people. Trust elements must be honest (founded 1985, regional licensing,
   service breadth). Mark any testimonial as representative/placeholder.
3. Imagery must look bespoke and on-brand — apply a consistent duotone treatment
   (ink shadows × hatari-blue highlights) so nothing reads as raw stock. (See Step 8.)
4. Build the WhatsApp floating widget on EVERY page (Step 10). Number: +256 702 646621.
5. Place the provided shield logo at /public/brand/hatari-logo.jpg (supplied separately).
   Build a header lockup and a favicon/og-image from it.
6. Accessibility floor: visible focus, alt text, contrast ≥ 4.5:1 for body text,
   respect prefers-reduced-motion (disable the "patrol" sweep + parallax).
