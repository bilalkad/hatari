# Page Layouts & Visual Guide

Since screenshots are challenging in this environment, here's a detailed walkthrough of each page's layout and content.

---

## 1. Home Page (`/`)

**Visual Flow** (top to bottom):

### Header (Sticky)
- Logo on left (Hatari shield + "SECURITY SERVICES")
- Nav menu on right (Security, Recruitment, Pricing, About, Contact)
- Mobile: hamburger menu (reveals full-screen overlay)
- Transparent until user scrolls 8px, then dark bg with backdrop blur

### Hero Section
- **Background**: Gradient from ink to steel
- **Left**: HeroArcher illustration (custom SVG, kneeling archer with bow, duotone: steel silhouette + blue rim light)
- **Right**: 
  - Tagline: "Vigilance without compromise" (uppercase, Oswald, 2.6rem–5rem)
  - Subline: "Since 1985... East Africa + GCC" (Sora, 1.0625rem, mist color)
  - CTAs: "Explore security →" (blue button) and "View jobs →" (green button)
  - Live stat strip below (3 numbers with CountUp animation): e.g., "40 years", "2 regions", "Services"
- **Framing**: ShieldFrame border with patrol sweep (blue light traveling edge)
- **Accessibility**: Hero text appears instantly (no animation unless motion enabled)

### Two-Arm Split (Gateway)
- **Layout**: Flex row, two equal panels on wide desktop, stacked on mobile
- **Left Panel** (Security):
  - Blue (#1092D4) border and accent
  - Title: "Security Solutions" (uppercase)
  - Description: "Armed & unarmed guarding, K9, electronic systems, consultancy"
  - Button: "Explore →" (blue)
  - On hover: Lift 4px, border accent brightens
- **Right Panel** (Recruitment):
  - Green (#1B6748) border and accent
  - Title: "Overseas Work" (uppercase)
  - Description: "Licensed placement in Gulf countries. Honest work, done by the book."
  - Button: "Apply now →" (green)
  - On hover: Lift 4px, border accent brightens
- **Spacing**: 5px margin on mobile, 8px on desktop

### Security Preview Section
- **Eyebrow**: "SECURITY SOLUTIONS · EAST AFRICA" (uppercase, blue rule underneath)
- **Heading**: "What we guard" (h2, 2rem–3.2rem)
- **Lead**: "Five disciplines, one chain of command — armed or unarmed, by the night or around the clock." (Sora, mist color)
- **Cards**: 3-column grid (1 col on mobile, 2 on tablet)
  - Each card shows: Icon, service title, scope (one-liner), tags, "Learn more →" link
  - On hover: Lift 4px, border shifts to blue
  - Services: Manned-guarding, K9-units, Electronic-security, Consultancy, VIP-protection
- **All Serviceslink**: Right-aligned, "All services →" (blue)

### Recruitment Preview Section
- **Background**: Light paper (#F4F6F7) — only light section on the site
- **Eyebrow**: "LICENSED OVERSEAS RECRUITMENT · GULF COUNTRIES" (uppercase, green rule)
- **Heading**: "Work opportunities" (h2)
- **Lead**: "We place skilled and professional workers in the Gulf. Honest process, fully licensed."
- **Chips**: 8 green-accented chips (like large tags):
  - Domestic, Hospitality, Cleaning, Security-support, Construction, Logistics, Skilled, Professional-admin
  - Each shows category letter (A–H, tabular), icon, title, blurb
  - Click → accordion expands with roles, destinations
- **Apply Link**: "Apply abroad →" (green button, centered)

### Why Hatari Section
- **Eyebrow**: "WHY HATARI" (uppercase, blue rule)
- **Heading**: "Trust, earned honestly" (h2)
- **Lead**: "No inflated numbers. Just what four decades on the ground actually buys you."
- **Cards**: 4-column grid (1 col mobile, 2 tablet, 4 desktop)
  - Each card:
    - Mark (left): "1985" or "Full-spectrum" (tabular, gold or paper)
    - Icon (right): GuardPost, CctvNode, etc.
    - Title: "Founded in Kenya", "Breadth of service", etc.
    - Detail: 1–2 sentence explanation (mist color)
  - On hover: Lift 4px, border shifts to blue

### Process Section
- **Heading**: "How we deploy" (h2)
- **Rail**: Vertical line on left (or horizontal on mobile)
- **5 Steps**: 
  1. Assess (strategic risk assessment)
  2. Plan (tailored security strategy)
  3. Deploy (vetted guards, K9, systems)
  4. Monitor (24/7 oversight)
  5. Review (continuous improvement)
- Each step shows: numbered marker, icon, title, description
- **Connected**: Dotted line between steps

### CTA Band
- **Background**: Dark (ink with subtle gradient)
- **Content**: Centered column
  - Heading: "Talk to our operations desk" (h2, white)
  - Subtext: "Whether you need security or are looking for work abroad, let's start a conversation."
  - Button: "Get a quote →" (blue)
  - Phone: "+256-787-287798" (clickable link)
  - WhatsApp shortcut: "or message us on WhatsApp →" (with WhatsApp icon)

### WhatsApp FAB (Fixed)
- **Position**: Bottom-right corner
- **Appearance**: Circular button (64px), WhatsApp green (#25D366)
- **Animation**: Gold pulse ring (2s infinite, disabled under prefers-reduced-motion)
- **On hover/tap**: Expands to card above button
  - Card shows: "Chat with Hatari", "Typically replies fast", prompt text, "Start chat" button
  - Prefill text depends on route (security vs. recruitment)
- **Entrance**: Fades in after ~1.2s OR when scrolling past hero section

### Footer
- **3-Column Layout** (stacked on mobile):
  1. Logo + company blurb + "Est. 1985" shield badge
  2. Two-column nav (Security links, Recruitment links)
  3. Contact (address, phone, email, Google Map embed, social icons)
- **Social Row**: Facebook, Instagram, LinkedIn, WhatsApp (custom SVG icons)
- **Dividers**: Hairline #line color between sections

---

## 2. Security Solutions Page (`/security`)

### Sub-Hero
- **Eyebrow**: "SECURITY SOLUTIONS · EAST AFRICA" (blue rule)
- **Heading**: "Read the risk. Then deploy." (h1)
- **Lead**: "Assessment-led security for enterprises, government, residential, retail, and VIP."
- **CTAs**: "Request a quote →" (blue button), "View pricing →" (outlined)

### Five Disciplines Section
- **Heading**: "Five disciplines, one command" (h2)
- **Cards**: 3-column grid (same as home SecurityPreview)
  - Icon, title, scope, tags, "VIEW SERVICE →" link
- **Tags**: Service categories (e.g., "Armed", "Unarmed", "24/7")

### Who We Protect
- **Heading**: "Our clients" (h3)
- **Strip**: 5 category badges (enterprise, government, residential, retail, vip)
- Each badge shows icon + label, bordered

### Consultancy Callout
- **Background**: Dark (ink) with gold accent border
- **Eyebrow**: "START WITH AN ASSESSMENT" (gold, uppercase)
- **Heading**: "Risk assessment consultancy" (h2, blue)
- **Lead**: "Every deployment starts with a thorough site survey and threat analysis."
- **Button**: "Book an assessment →" (gold background, dark text)

### Footer (standard)

---

## 3. Security Service Detail Pages (`/security/[route]`)

**5 Routes**: manned-guarding, k9-units, electronic-security, consultancy, vip-protection

### Sub-Hero
- **Back Link**: "← Back to security" (blue)
- **Eyebrow**: "SECURITY SOLUTIONS" (blue rule)
- **Heading**: Service title (e.g., "Manned Guarding") (h1)
- **Hero-line**: Key value proposition (1 sentence)
- **Tag Pills**: Service attributes (e.g., "Armed", "Unarmed", "24/7", "Residential")
- **CTAs**: "Request a quote →" (blue button), "View pricing →" (outlined)

### What's Included
- **2-Column Layout** (stacked on tablet/mobile):
  - **Left**: "What's included" (h3)
    - Bullet list with blue checkmark icons
    - Examples: "Vetted security personnel", "Risk assessment", "24/7 monitoring"
  - **Right**: "Typical use-cases" (h3)
    - Chip-style list of scenarios
    - Examples: "Corporate offices", "Government buildings", "Residential estates"

### Duotone Plate (Visual Placeholder)
- **Large Image Area**: 16:9 aspect
- **Treatment**: Duotone (ink shadows, blue highlights) + film grain + hairline border
- **Overlay**: Faded service icon, subtle grid texture
- **Label**: Service name in corner
- (When real images sourced, replace with <BrandedImage>)

### Quote CTA Band
- **Background**: Blue-tinted (darker blue gradient)
- **Content**: Centered, white text
  - Heading: "Ready to protect your asset?" (h2)
  - Button: "Request a quote →" (white background, blue text)

### Footer (standard)

---

## 4. Recruitment Page (`/recruitment`)

### Light Paper Hero
- **Background**: Paper (#F4F6F7) — light section
- **Eyebrow**: "LICENSED OVERSEAS RECRUITMENT · GCC" (green rule, dark text)
- **Heading**: "Honest work abroad, done by the book." (h1, ink color)
- **Lead**: "Hatari is a fully licensed external labour-export company. We place skilled workers in Gulf countries with full transparency and legal compliance."
- **HeroArcher**: Green ShieldFrame with patrol animation

### Audience Tabs
- **2 Tabs** (ARIA tabs, keyboard nav):
  1. **Worker**: "I'm looking for work"
    - Button: "Apply abroad →" (large, green)
    - Link: "or message us on WhatsApp →" (with icon)
  2. **Employer**: "I need workers"
    - Text: "Talk to our operations desk for volumes and custom roles."
    - Button: "Call +256-787-287798" (blue)
    - Link: "Email: kwiringirajb@yahoo.com" (blue)
- Tab switching via arrow keys + click

### Category Accordion
- **8 Details Elements** (native, styled):
  - **Header** (clickable, ::-webkit-details-marker hidden):
    - Letter badge (A–H, tabular, green, 24px square)
    - Icon (job category symbol)
    - Title: "Category A: Domestic Work"
    - Chevron (rotates 180° on open)
  - **Content** (summary → details pattern):
    - Blurb: "2–3 sentences about category"
    - Roles: 2-column grid of job titles
    - Destinations: "Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, Oman"
    - Category H special: Gold-boxed note with disclaimer
      "As the company grows, we can also supply these... not a current guarantee..."

### How Placement Works
- **Heading**: "The process" (h2)
- **5-Step Strip**: 
  1. Register (complete application)
  2. Screening (background check, interviews)
  3. Matching (paired with suitable roles)
  4. Documentation (visa, contracts prepared)
  5. Deployment (fly to destination)
- Numbered rail with icons + descriptions

### Compliance Note
- **Gold-Accented Box**:
  - Heading: "Legal & transparent" (h3, blue)
  - Content: "Hatari is fully licensed by the government of Uganda as an external labour-export company. All placements follow labour laws, include proper documentation, and guarantee fair treatment."

### Footer (standard)

---

## 5. Apply for Work Abroad (`/recruitment/apply`)

### Light Paper Hero
- **Eyebrow**: "APPLY ABROAD" (green rule)
- **Heading**: "Let's get you working" (h1)

### Form (Green Styling)
- **Background**: Light paper with green accents
- **Fields**:
  1. Full name (text)
  2. Phone (tel, defaults to +256)
  3. Email (email)
  4. Age (number, 18+ validation)
  5. Gender (select: male, female, other, prefer-not-to-say)
  6. Current location (text)
  7. Job category (select, shows example role as placeholder)
  8. Specific role you're interested in (text)
  9. Passport status (select: yes, pending, none)
  10. Work experience (textarea)
  11. Availability (select: immediately, 1 month, 3 months, 6 months)
  12. CV upload (optional, file input, <5MB)
- **Submit Button**: "Apply now →" (green)
- **WhatsApp Link**: "or message us on WhatsApp →" (with icon)

### Success State
- **After Submit**: Card transitions to success
  - CheckCircle2 icon (green)
  - Heading: "Application received!"
  - Message: "We'll review your application and be in touch within 48 hours. You can also message us on WhatsApp for updates."
  - Buttons: "Apply again →" (green), "Back home →" (outlined)

### Form Validation
- Real-time error feedback under each field
- Error borders (red) on invalid fields
- Success checkmarks on valid fields

---

## 6. Request a Guard (`/request-a-guard`)

### Dark Hero
- **Eyebrow**: "REQUEST A QUOTE" (blue rule)
- **Heading**: "Let's assess your security needs" (h1)

### Form (Blue Styling)
- **Background**: Dark with blue accents
- **Fields**:
  1. Organisation name (text)
  2. Contact person (text)
  3. Phone (tel)
  4. Email (email)
  5. Site type (select: enterprise, government, residential, retail, event)
  6. Services needed (checkboxes × 5)
     - ☐ Manned guarding
     - ☐ K9 units
     - ☐ Electronic security
     - ☐ Consultancy
     - ☐ VIP protection
  7. Number of guards (number, 1–500)
  8. Armed or unarmed? (select: armed, unarmed, mixed)
  9. K9 units needed? (checkbox: yes/no)
  10. Location (text)
  11. Start date & time (datetime)
  12. Threat context (textarea, 10–500 chars)
- **Submit Button**: "Request quote →" (blue)

### Success State
- **After Submit**: Card transitions to success
  - CheckCircle2 icon (blue)
  - Heading: "Quote request received!"
  - Message: "Our operations team will assess your requirements and send a custom quote within 24 hours."
  - Buttons: "Request another →" (blue), "Back home →" (outlined)

---

## 7. Pricing Page (`/pricing`)

### Hero
- **Heading**: "Quoted after we read the risk" (h1)
- **Lead**: "Below are indicative ranges. Your final quote reflects site assessment, threat level, and specific requirements."

### 3-Tier Pricing
- **Cards**: 3-column grid (1 col mobile, 2 tablet, 3 desktop)
  - **Tier 1: Standard**
    - Description: "Small enterprise, retail, residential"
    - Range: "UGX 800,000 – 1,200,000 per month"
    - Features list (checkmarks)
    - Button: "Get quote →" (blue)
  - **Tier 2: Enhanced**
    - Description: "Medium government, mixed-deployment"
    - Range: "UGX 1,200,000 – 2,500,000 per month"
    - More features
    - Button: "Get quote →" (blue)
  - **Tier 3: Specialist**
    - Description: "Large enterprise, high-threat, multi-unit"
    - Range: "UGX 2,500,000+ per month"
    - Full feature set
    - Button: "Get quote →" (blue)

### Disclaimer Box
- **Gold Background** (#E8E929 / #C9C734)
- **Heading**: "Important" (h3)
- **Text**: "Indicative only. Your final quote will reflect risk assessment, site survey, threat context, and custom requirements. Minimum engagement terms apply."

### Recruitment Note
- **Text**: "Overseas recruitment fees follow licensed labour-export regulations. Confirmed per contract."

---

## 8. About Page (`/about`)

### Hero
- **Heading**: "Forty years on watch" (h1)
- **Subheading**: "Hatari. Vigilance without compromise." (h2)

### Etymology
- **Heading**: "The name" (h3)
- **Content**: "Hatari is Swahili for 'danger.' We chose it to reflect our purpose: we read the risk, anticipate danger, and deploy accordingly. Quiet confidence. No theatrics."

### Values Section
- **3 Cards** (1 col mobile, 2 tablet, 3 desktop):
  - **Integrity**: Description
  - **Vigilance**: Description
  - **Accountability**: Description
- Each with icon and blue accent border

### Timeline
- **Vertical Rail** (mobile: stacked):
  - 1985: Founded in Kenya (detail)
  - 1995: Expanded to Uganda (detail)
  - 2005: K9 program launched (detail)
  - 2015: Licensed for GCC recruitment (detail)
  - 2025: Serve 5+ countries, 100+ clients (detail)
- Each event shows year + description

---

## 9. Contact Page (`/contact`)

### Hero
- **Heading**: "Get in touch" (h1)
- **Lead**: "Multiple ways to reach us. Choose what works for you."

### 2-Column Layout (1 col on mobile)

**Left Column**:
- **Address**
  - P.O. Box 145327
  - Kampala, Uganda
- **Hours**
  - Monday–Friday: 8am–5pm
  - Saturday: 9am–1pm
  - Sunday: Closed
- **Phone**: +256-787-287798 (clickable tel link)
- **Email**: kwiringirajb@yahoo.com (mailto link)
- **Action Buttons**:
  - "Call now →" (blue)
  - "Message on WhatsApp →" (green, opens wa.me/)

**Right Column**:
- **Google Map Embed** (16:9 aspect)
  - Centered on Kampala office
  - Clickable, zoomable
  - Shows address pin
- **Contact Form** (below map on mobile)
  - Name (text)
  - Email (email)
  - Phone (tel)
  - Message (textarea)
  - Submit button (blue)
  - Success message on submit

---

## Mobile Responsive Behavior

### Breakpoints
- **375px (mobile)**:
  - 1-column layouts
  - Hamburger menu
  - Larger touch targets (≥48px)
  - Stack cards vertically
  - Full-width buttons
  
- **768px (tablet)**:
  - 2-column grids
  - Begin horizontal layouts
  - Sidebars if applicable
  
- **1280px (desktop)**:
  - 3–4 column grids
  - Full navigation menu
  - Side-by-side panels

### Safe-Area Inset
- **WhatsAppFab**: Respects mobile notches (iOS, Android notched devices)
  - Bottom-right: `max(1.25rem, env(safe-area-inset-bottom) + 1.25rem)`
  - Right: `max(1.25rem, env(safe-area-inset-right) + 1.25rem)`

---

## Accessibility Features (Visible on Every Page)

### Focus Indicators
- **Blue outline** (hatari-blue, 2px offset)
- **Visible when tabbing** through interactive elements
- **Enhanced contrast** for keyboard users

### Skip Links (if needed)
- "Skip to main content" link at top of page (hidden until focused)

### Motion States
- All animations check `prefers-reduced-motion`
- Under reduced motion:
  - Patrol border → static
  - Page reveals → instant
  - Hover effects → color only, no lift
  - CountUp → final value shown

### Form Accessibility
- **Labels associated** with inputs via `<label for>`
- **Error messages** linked to fields via `aria-invalid`
- **Help text** under some fields for context
- **Required fields** marked with `<em>*</em>` or aria-required

---

## Visual Summary Table

| Page | Arm | Hero | Primary CTA | Dark/Light |
|------|-----|------|-------------|-----------|
| Home | Both | HeroArcher in ShieldFrame | "Explore" / "Apply" | Dark |
| Security | Security (Blue) | Headline + CTAs | "Request quote" | Dark |
| Security Detail | Security (Blue) | Service title + CTAs | "Get quote" | Dark |
| Recruitment | Recruitment (Green) | Light paper + tabs | "Apply" / "Call" | Light |
| Apply Abroad | Recruitment (Green) | Eyebrow + form | "Apply now" | Light |
| Request Guard | Security (Blue) | Eyebrow + form | "Request quote" | Dark |
| Pricing | Security (Blue) | Headline | "Get quote" × 3 | Dark |
| About | Security (Blue) | Company tagline | None | Dark |
| Contact | Both | Eyebrow | "Call" / "Message" | Dark |

---

All pages feature:
✅ Header (sticky)  
✅ Footer (consistent)  
✅ WhatsAppFab (fixed, on all routes)  
✅ Responsive layout (mobile-first)  
✅ Accessibility (WCAG AA)  
✅ Motion compliance (reduced-motion safe)
