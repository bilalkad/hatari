# Hatari Security Services — Web App

**Vigilance without compromise.** Official web app for Hatari Security Services — East Africa's trusted security firm + licensed Gulf recruitment agency (since 1985).

## Quick Start

### Prerequisites
- Node.js 18+ (recommended: 20 LTS)
- npm 9+

### Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Type check (no build)
npx tsc --noEmit

# Format code
npm run format
```

### Build & Test

```bash
# Production build
npm run build

# Start production server
npm start

# Run Lighthouse audit
npx lighthouse http://localhost:3000 --preset=desktop --view
```

## Deployment: Vercel

### Quick Deploy

```bash
# Install Vercel CLI
npm install -g vercel

# First-time deploy
vercel

# Subsequent deploys
vercel --prod
```

Or connect GitHub repo to Vercel dashboard for automatic deploys on push.

### Environment Variables (Set in Vercel Dashboard)

```
RESEND_API_KEY=...           # Email service (if using Resend)
GOOGLE_MAPS_API_KEY=...      # Contact page map embed
NEXT_PUBLIC_SITE_URL=https://hatarisecurity.ug
```

### Pre-Deployment Checklist

- [ ] Update `baseUrl` in `lib/metadata.ts` (currently `hatarisecurity.ug`)
- [ ] Source/generate all images from `/public/img/ART_DIRECTION.md`
- [ ] Wire up form backends (see TODO stub list below)
- [ ] Run Lighthouse audit (target: 90+ all metrics)
- [ ] Test accessibility: keyboard nav, reduced-motion, screen reader
- [ ] Test mobile: 375px, 768px, 1280px viewports

## Project Structure

```
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx          # Root layout + JSON-LD schema
│   ├── globals.css         # Tailwind + design tokens
│   ├── page.tsx            # Home page
│   ├── security/           # Security Solutions
│   ├── recruitment/        # Recruitment & overseas jobs
│   ├── request-a-guard/    # Guard request form
│   ├── pricing/            # Pricing page
│   ├── about/              # About page
│   ├── contact/            # Contact form + map
│   └── api/                # API routes (TODO: backends)
├── components/
│   ├── brand/              # Design system (Logo, Shield, Eyebrow, etc.)
│   ├── layout/             # Header, Footer, WhatsAppFab
│   ├── ui/                 # Reveal, CountUp, BrandedImage
│   ├── forms/              # ApplyAbroadForm, RequestAGuardForm
│   └── sections/           # Page sections
├── content/                # Data (services, job categories)
├── lib/
│   ├── forms.ts            # Zod validation schemas
│   ├── metadata.ts         # SEO + JSON-LD
│   └── utils.ts            # cn() utility
├── public/
│   ├── brand/              # Logos
│   ├── img/                # Photography (placeholder)
│   ├── sitemap.xml         # SEO sitemap
│   ├── robots.txt          # Crawling policy
│   └── og-image.svg        # OpenGraph preview
└── .claude/                # Claude Code config
```

## Customization

### Brand Colors
Edit `app/globals.css` `:root`:
```css
--ink:        #0B0B0C
--hatari-blue: #1092D4   /* Security accent */
--laurel:     #1B6748    /* Recruitment accent */
--gold:       #E8E929    /* Signal color */
```

### Copy & Content
- Home: `app/page.tsx`
- Services: `content/services.ts`
- Job categories: `content/jobCategories.ts`
- About/contact: respective page files

### Images
- Place in `/public/img/`
- Use `<BrandedImage>` for automatic duotone
- Set `priority` for above-fold, omit for below-fold (lazy-loads)
- See `/public/img/ART_DIRECTION.md` for prompts

## API Stubs & TODOs

Before launch, wire up:

1. **Email Backends**
   - `POST /api/apply` (recruitment applications)
   - `POST /api/quote` (guard requests)
   - Currently: console.log only
   - TODO: Integrate Resend, SendGrid, or AWS SES
   - TODO: Forward to operations CRM dashboard

2. **Google Maps**
   - Contact page embed (currently placeholder)
   - TODO: Add `GOOGLE_MAPS_API_KEY` environment variable
   - TODO: Center on Kampala office (0.3472° N, 32.5825° E)

3. **Image Assets**
   - Hero images, service photos, category thumbnails
   - Currently: placeholder SVGs
   - TODO: Generate with DALL-E/Midjourney or source from Unsplash
   - TODO: Run through duotone (`<BrandedImage>`) for branding

4. **Analytics** (Optional)
   - Currently: None
   - TODO: Add Google Analytics 4 or Plausible
   - TODO: Track form submissions, button clicks, page views

5. **WhatsApp Business API** (Optional Enhancement)
   - Currently: Direct wa.me/ link
   - TODO: Integrate WhatsApp Business API for auto-replies

## Accessibility & Motion

### Reduced Motion Support
All animations disabled when `prefers-reduced-motion: reduce`:
- Patrol border becomes static
- Page reveals appear instantly
- Hover effects simplified (color only, no lift)

### Keyboard Navigation
- Tab through nav, forms, buttons
- Enter/Space to activate
- ESC to close WhatsApp card
- Focus ring visible (hatari-blue)

### Contrast & Labels
- All text ≥ 4.5:1 contrast (WCAG AA)
- All images have descriptive alt text
- Form fields have associated labels
- ARIA attributes on interactive elements

## Performance Targets

- **Lighthouse Performance**: ≥ 85
- **Lighthouse Accessibility**: ≥ 90
- **Lighthouse Best Practices**: ≥ 90
- **CLS**: < 0.1
- **LCP**: < 2.5s

## Troubleshooting

### `.next` Corruption
```bash
rm -rf .next && npm run dev
```

### Form TypeScript Errors
Ensure `lib/forms.ts` schema matches component types. Provide explicit type:
```tsx
const form = useForm<ApplyAbroadFormData>({ resolver: ... })
```

### Images Not Loading
- Verify path is in `/public/` (not `/src/`)
- Use `<Image>` from `next/image`, not `<img>`
- Check `alt` text is present

## Code Style

- **TypeScript**: Strict mode enabled
- **Components**: Functional, props as typed interfaces
- **Tailwind**: Use design token variables
- **Files**: kebab-case for routes/components, PascalCase exports
- **Motion**: CSS-first where possible (no JS overhead)

---

**Contact:** kwiringirajb@yahoo.com | +256-787-287798 | WhatsApp: +256 702 646621

**Est. 1985** — East Africa + GCC
