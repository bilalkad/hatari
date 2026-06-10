# Hatari Security — Art Direction & Image Prompts

All imagery must feel **owned and bespoke** — no generic stock look. Use these prompts
as-is with your image generator (DALL-E 3+, Midjourney, etc.) OR source from Unsplash/Pexels
using the same scene descriptions.

**Output format:** 16:9 (1920×1080 minimum) unless noted. Shoot/render in crisp daylight or
controlled low-light (no blown highlights, no clipped shadows — we need detail to duotone).

**Post-processing:** All images receive the same duotone treatment (shadows → ink #0B0B0C,
highlights → hatari-blue #1092D4 for security / laurel #1B6748 for recruitment) via CSS
blend modes or pre-render. See `/components/ui/BrandedImage.tsx` for component.

---

## SECURITY ARM (BLUE DUOTONE)

### Home hero background (16:9, 1920×1080)
**Prompt:**
Professional African security officer in dark navy uniform on night watch outside a modern
Kampala commercial building, cinematic low light, shallow depth of field, blue rim light on
face and collar, serious and competent expression, no logos, no text, shot from chest up at
eye level, modern architecture in soft focus background.

**Notes:** This is the HERO — spend the time here. Should feel cinematic and trustworthy.
No cartoonish lighting.

---

### Manned Guarding detail page (16:9)
**Prompt:**
Two uniformed security guards in dark navy at a controlled vehicle gate, morning golden hour,
East African corporate compound, alert posture, one checking clipboard, vehicle in background,
professional gatehouse structure, clean and composed.

---

### K9 Units detail page (16:9)
**Prompt:**
Handler with an attentive German Shepherd K9 on patrol, dawn light, controlled outdoor setting,
handler in uniform, dog alert and focused, professional canine work posture, no play or aggression,
cinematic depth.

---

### Electronic Security detail page (16:9)
**Prompt:**
Close detail of a CCTV control room with multiple monitors displaying security feeds, operator
silhouette in foreground, blue screen glow on face and controls, professional monitoring setup,
serious focus, modern security operation center.

---

### Consultancy detail page (16:9)
**Prompt:**
Two professionals (male and female, diverse ethnicities) reviewing a site risk assessment map
on a tablet in a modern boardroom or field office, daylight from windows, serious discussion,
maps and safety plans visible, competent and thoughtful posture.

---

### VIP Protection detail page (16:9)
**Prompt:**
Discreet close-protection officer in dark suit with earpiece beside a black SUV, alert but
composed, hand near lapel, professional security posture, modern corporate setting, daylight,
no obvious weapon visible, understated and professional.

---

## RECRUITMENT ARM (LAUREL DUOTONE)

### Recruitment home section bg (16:9, 1920×1080)
**Prompt:**
Confident Ugandan worker with a small travel suitcase at an airport departure hall, warm morning
light, optimistic and dignified posture, modern airport architecture, no distress, hopeful
expression, professional clothing, shot from mid-body up.

**Notes:** HOPEFUL, not anxious. This is about opportunity, not desperation. Duotone will shift
to laurel green for this arm.

---

### Job Category A — Domestic Workers (4:3 or 1:1)
**Prompt:**
Respectful portrait of a professional domestic worker in clean uniform, well-lit home or apartment
setting, dignified posture, confident expression, modern and clean environment, warm light.

---

### Job Category B — Hospitality (4:3 or 1:1)
**Prompt:**
Hotel or restaurant service professional in clean uniform, setting serving drinks or food,
professional posture, modern hospitality venue, warm and welcoming.

---

### Job Category C — Cleaning (4:3 or 1:1)
**Prompt:**
Professional facility cleaner in uniform, commercial or corporate space, posture shows skill
and pride in the work, modern building interior, clean and organized.

---

### Job Category D — Security Support (4:3 or 1:1)
**Prompt:**
Security support worker (unarmed guard or control-room operator) in professional uniform,
alert and composed, modern security setting.

---

### Job Category E — Construction (4:3 or 1:1)
**Prompt:**
Skilled construction worker (mason, carpenter, or welder) at a construction site, tools visible,
professional posture, modern East African building site, daylight, safe practices evident.

---

### Job Category F — Logistics (4:3 or 1:1)
**Prompt:**
Logistics or warehouse professional with a pallet, forklift, or shipping container in
background, professional uniform, modern warehouse, organized and efficient.

---

### Job Category G — Skilled Trades (4:3 or 1:1)
**Prompt:**
Certified tradesperson (electrician, plumber, or mechanic) with tools or at workstation,
professional uniform, modern workspace, competent posture.

---

### Job Category H — Professional & Admin (4:3 or 1:1)
**Prompt:**
Office professional at desk or in meeting, modern corporate setting, professional attire,
confident expression, desktop or laptop visible, contemporary workplace.

---

## STORAGE & NAMING

Save all images under `/public/img/` with clear names:
- `/public/img/hero-security-officer.jpg` (home hero)
- `/public/img/service-manned-guarding.jpg` (manned guarding detail)
- `/public/img/service-k9.jpg`
- `/public/img/service-cctv.jpg`
- `/public/img/service-consultancy.jpg`
- `/public/img/service-vip.jpg`
- `/public/img/recruitment-airport.jpg` (recruitment hero)
- `/public/img/category-domestic.jpg`
- `/public/img/category-hospitality.jpg`
- `/public/img/category-cleaning.jpg`
- `/public/img/category-security-support.jpg`
- `/public/img/category-construction.jpg`
- `/public/img/category-logistics.jpg`
- `/public/img/category-skilled.jpg`
- `/public/img/category-professional.jpg`

## CREDITS & LICENSES

If using Unsplash / Pexels, add an entry to `/public/LICENSES.md`:

```
Image: [filename]
Source: Unsplash / Pexels
Photographer: [Name]
URL: [direct link]
License: CC0 / Unsplash License
Usage: [Brief description]
```

---

## BRAND TREATMENT (Applied in Components)

All images are processed via the `<BrandedImage>` component, which applies:

1. **Duotone blend**: CSS mix-blend-mode (screen + multiply) with gradient overlays
   - Shadows fade toward ink (#0B0B0C)
   - Highlights lift toward hatari-blue (#1092D4) or laurel (#1B6748)
2. **Film grain**: Subtle texture overlay
3. **Border**: 1px hairline in --line color
4. **Optional clip**: `.shield-clip` on hero images
5. **Responsive**: next/image with proper `sizes` and `priority` on above-fold

See `/components/ui/BrandedImage.tsx` for the implementation.
