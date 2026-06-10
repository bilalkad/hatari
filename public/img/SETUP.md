# Image Integration Guide

## Overview

The Hatari site uses a **branded duotone treatment** applied via the `<BrandedImage>` component.
This guide walks you through sourcing images and integrating them.

## Step 1: Source Images

Use the art-direction prompts in `ART_DIRECTION.md`. Two options:

**Option A: AI Generation (DALL-E 3, Midjourney)**
- Use the exact prompts provided
- Request 16:9 (1920×1080) unless noted otherwise
- Save as high-quality JPG under `/public/img/`
- Export with minimal compression

**Option B: Stock Photography (Unsplash, Pexels)**
- Use the scene descriptions as search queries
- Verify images show East Africa / Gulf contexts where relevant
- Download at 1920×1080 or higher
- Save under `/public/img/`
- Add credits to `LICENSES.md`

## Step 2: File Naming Convention

Follow this naming so components can find them:

```
/public/img/
  hero-security-officer.jpg          # home hero (security arm)
  recruitment-airport.jpg             # home recruitment section
  service-manned-guarding.jpg         # manned guarding detail
  service-k9.jpg
  service-cctv.jpg
  service-consultancy.jpg
  service-vip.jpg
  category-domestic.jpg               # job categories
  category-hospitality.jpg
  category-cleaning.jpg
  category-security-support.jpg
  category-construction.jpg
  category-logistics.jpg
  category-skilled.jpg
  category-professional.jpg
```

## Step 3: Use BrandedImage Component

In your pages, use `<BrandedImage>` to automatically apply duotone:

```tsx
import { BrandedImage } from "@/components/ui/BrandedImage";

export default function HomePage() {
  return (
    <section>
      <BrandedImage
        src="/img/hero-security-officer.jpg"
        alt="Security officer on night watch"
        arm="security"
        priority
        clip
        sizes="100vw"
        className="h-96"
      />
    </section>
  );
}
```

### BrandedImage Props

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `src` | string | — | Path to image in `/public/img/` |
| `alt` | string | — | Descriptive alt text (required) |
| `arm` | `"security" \| "recruitment"` | `"security"` | Duotone accent: blue or laurel |
| `clip` | boolean | false | Apply `.shield-clip` for hero images |
| `priority` | boolean | false | Set to true for above-fold images (LCP optimization) |
| `sizes` | string | `"100vw"` | next/image sizes for responsive loading |
| `aspectClassName` | string | `"aspect-video"` | Tailwind aspect ratio (e.g., `"aspect-[4/3]"`) |
| `className` | string | — | Extra Tailwind classes |

## Step 4: Duotone Treatment Explained

The `<BrandedImage>` component applies:

1. **Grayscale base**: `filter: grayscale(1) contrast(1.05)`
2. **Screen blend**: Highlights lifted toward the accent color (blue/laurel)
3. **Multiply blend**: Shadows crushed toward ink (#0B0B0C)
4. **Film grain**: Subtle texture overlay
5. **Hairline border**: 1px --line color

This gives all images a **cohesive, owned look** — not raw stock.

### The CSS behind it:

```css
/* In <BrandedImage> */
image {
  filter: grayscale(1) contrast(1.05) brightness(1.02);
}

/* Screen overlay (highlights) */
.duotone-screen {
  background: linear-gradient(135deg, #1092D4, #0A6BA0);
  mix-blend-mode: screen;
  opacity: 0.5;
}

/* Multiply overlay (shadows) */
.duotone-multiply {
  background: linear-gradient(to bottom, rgba(11, 11, 12, 0.1), #0B0B0C);
  mix-blend-mode: multiply;
  opacity: 0.85;
}
```

## Step 5: Example Implementations

### Home Hero (Security)

```tsx
// app/page.tsx — Hero section
<ShieldFrame>
  <BrandedImage
    src="/img/hero-security-officer.jpg"
    alt="Security officer on night watch"
    arm="security"
    priority
    clip
    sizes="(max-width: 1024px) 100vw, 50vw"
  />
</ShieldFrame>
```

### Recruitment Landing

```tsx
// app/recruitment/page.tsx — Light hero
<ShieldFrame patrolColor="var(--laurel-lit)">
  <BrandedImage
    src="/img/recruitment-airport.jpg"
    alt="Ugandan worker with travel suitcase at airport"
    arm="recruitment"
    priority
    clip
  />
</ShieldFrame>
```

### Service Detail Page (Manned Guarding)

```tsx
// app/security/manned-guarding/page.tsx
<DuotonePlate icon={GuardPost} label="Manned Guarding">
  <BrandedImage
    src="/img/service-manned-guarding.jpg"
    alt="Two uniformed guards at a vehicle gate"
    arm="security"
    aspectClassName="aspect-[4/3]"
  />
</DuotonePlate>
```

### Job Category (Hospitality)

```tsx
// In a category grid component
<BrandedImage
  src="/img/category-hospitality.jpg"
  alt="Hotel service professional in uniform"
  arm="recruitment"
  aspectClassName="aspect-[4/3]"
/>
```

## Step 6: Performance Notes

- **priority**: Set true only for above-fold images (hero, first section)
- **sizes**: Use responsive sizes so next/image generates multiple derivatives
- **alt text**: Always provide descriptive alt text for accessibility

## Step 7: Troubleshooting

**Image looks too washed out:**
- The duotone is intentional. Check that your source image has good contrast (not blown highlights, not crushed shadows).
- If the image looks flat, increase the `contrast` value in `BrandedImage`.

**Colors don't feel right:**
- Security arm should have blue highlights (hatari-blue #1092D4)
- Recruitment arm should have green highlights (laurel #1B6748)
- If the tone is off, check the `arm` prop.

**Image loads slowly:**
- Ensure you've set `priority={true}` for above-fold images
- Check that image file size is < 100KB (for JPG, use 80-85 quality)

## Step 8: Credits & Attribution

If using stock photos, add to `/public/LICENSES.md`:

```markdown
### category-hospitality.jpg
- **Source:** Unsplash
- **Photographer:** John Smith
- **URL:** https://unsplash.com/photos/abc123
- **License:** CC0 (Public Domain)
- **Usage:** Job category hospitality card
```

---

**When ready to drop in images:**
1. Generate/source images using ART_DIRECTION.md prompts
2. Save to `/public/img/` with correct filenames
3. Use `<BrandedImage>` component in pages
4. Add stock credits if applicable
5. Test responsive sizes on mobile/tablet/desktop

That's it. The duotone treatment is automatic.
