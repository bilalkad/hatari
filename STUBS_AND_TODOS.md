# Stubs & TODOs Before Launch

**All development features are complete.** The items below are external integrations and content that need to be wired up before going live.

---

## Critical Path (Required Before Launch)

### 1. Email Service Integration
**What**: Wire up form submission backends  
**Files**: 
- `app/api/apply/route.ts` (recruitment application form)
- `app/api/quote/route.ts` (security guard quote request)

**Current State**: Logs to console only  
**TODO**: 
```
[ ] Choose email provider (Resend, SendGrid, AWS SES, or SMTP)
[ ] Add API key to Vercel environment variables
[ ] Implement email sending in both route handlers
[ ] Send confirmation to applicant
[ ] Forward to operations team/CRM
[ ] Test with real form submission
```

**Suggested Implementation** (Resend):
```typescript
// app/api/apply/route.ts
import { Resend } from "resend";

export async function POST(request: Request) {
  const formData = await request.formData();
  const email = formData.get("email") as string;
  
  const resend = new Resend(process.env.RESEND_API_KEY);
  
  // Send confirmation to applicant
  await resend.emails.send({
    from: "noreply@hatarisecurity.ug",
    to: email,
    subject: "Application Received — Hatari Security Services",
    html: `<h1>Thank you</h1><p>We received your application and will be in touch.</p>`,
  });
  
  // Forward to operations
  await resend.emails.send({
    from: "noreply@hatarisecurity.ug",
    to: process.env.OPERATIONS_EMAIL!,
    subject: "New Recruitment Application",
    html: `<p>${email} applied for: ${formData.get("jobCategory")}</p>`,
  });
  
  return Response.json({ success: true });
}
```

---

### 2. Google Maps Embed
**What**: Contact page map  
**File**: `app/contact/page.tsx` (line ~120, currently placeholder iframe)

**Current State**: Placeholder iframe with `[API_KEY_PLACEHOLDER]`  
**TODO**:
```
[ ] Create Google Cloud project at console.cloud.google.com
[ ] Enable Maps JavaScript API
[ ] Create API key (restrict to domain)
[ ] Add to Vercel env: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
[ ] Replace placeholder in contact page
[ ] Test map loads and is centered on Kampala office
```

**Office Location**:
- Kampala, Uganda
- P.O. Box 145327
- Coordinates: 0.3472° N, 32.5825° E

**Embed Code** (replace `YOUR_API_KEY`):
```html
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8237...&key=YOUR_API_KEY"
  width="100%"
  height="400"
  style="border:0;"
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
```

---

### 3. Image Assets
**What**: Real photography for hero, service detail pages, and job categories  
**Files**: `/public/img/*.jpg` (currently placeholder SVGs)

**Art Direction**: See `/public/img/ART_DIRECTION.md` for detailed prompts

**Current State**: All placeholder SVGs  
**TODO**:
```
[ ] Source or generate 15+ images using:
    - DALL-E 3 (OpenAI)
    - Midjourney
    - Unsplash (for stock)
[ ] Follow naming convention:
    /public/img/hero-security-officer.jpg
    /public/img/service-manned-guarding.jpg
    /public/img/category-domestic.jpg
[ ] Ensure 16:9 aspect ratio (or per-prompt specs)
[ ] Compress to < 200KB each
[ ] Place in `/public/img/`
[ ] Test duotone rendering (<BrandedImage> will apply automatically)
```

**Estimated Budget**: $50–200 (depending on generator)

---

## High-Priority (Should Complete Before Launch)

### 4. Lighthouse Audit & Performance
**What**: Ensure 90+ on all four metrics  
**TODO**:
```
[ ] Run: npx lighthouse https://localhost:3000 --preset=desktop
[ ] Fix any issues in these areas:
    - Performance (target: 85+)
    - Accessibility (target: 90+)
    - Best Practices (target: 90+)
    - SEO (target: 90+)
[ ] Common fixes:
    - Image optimization (AVIF conversion)
    - Font loading (ensure swap display)
    - Core Web Vitals (LCP, CLS, FID)
    - Meta tags verification
```

---

### 5. Domain & Vercel Setup
**What**: Point custom domain to Vercel, enable HTTPS  
**TODO**:
```
[ ] Update baseUrl in lib/metadata.ts (currently hatarisecurity.ug)
[ ] Register domain hatarisecurity.ug (or preferred TLD)
[ ] Add domain to Vercel project (Domains tab)
[ ] Update DNS nameservers to Vercel
[ ] Wait for SSL certificate (auto-provisioned, ~5 min)
[ ] Test HTTPS works
```

**Domain Registry**: GoDaddy, Namecheap, Google Domains, or local registrar

---

### 6. Analytics Setup
**What**: Track user behavior, form submissions, traffic  
**TODO**:
```
[ ] Choose provider:
    ✓ Google Analytics 4 (free)
    ✓ Plausible (paid, privacy-focused)
    ✓ Fathom (paid)
[ ] Create property / account
[ ] Add tracking code to root layout
[ ] Set up conversion goals:
    - Form submissions (apply, request-a-guard)
    - WhatsApp clicks
    - Service detail page views
[ ] Test tracking with browser devtools
```

**GA4 Implementation**:
```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-XXXXXXXXXX');`}
</Script>
```

---

## Medium-Priority (Good to Complete)

### 7. Accessibility Manual Testing
**What**: Verify keyboard nav, screen reader compatibility, reduced motion  
**TODO**:
```
[ ] Keyboard Navigation:
    [ ] Tab through entire page
    [ ] Focus ring visible on all interactive elements
    [ ] Enter/Space activates buttons
    [ ] ESC closes WhatsApp card
[ ] Screen Reader (NVDA/JAWS/VoiceOver):
    [ ] All text readable
    [ ] Alt text present on images
    [ ] Form labels associated
    [ ] ARIA labels correct
[ ] Reduced Motion (DevTools → Emulate CSS media feature):
    [ ] Patrol border static
    [ ] Page reveals instant
    [ ] Hover animations simplified
[ ] Mobile (375px, 768px, 1280px):
    [ ] Text readable
    [ ] Buttons tappable (≥48px)
    [ ] No horizontal scroll
```

---

### 8. SEO Verification
**What**: Confirm sitemap, robots.txt, JSON-LD, OG images  
**TODO**:
```
[ ] sitemap.xml is accessible at /sitemap.xml
[ ] robots.txt is accessible at /robots.txt
[ ] JSON-LD schema valid (test at schema.org/validator)
[ ] og-image.svg renders correctly on social media (test with URL debuggers)
[ ] Per-route metadata correct (check head tags)
[ ] Submit sitemap to Google Search Console
[ ] Submit to Bing Webmaster Tools
```

---

### 9. Legal & Compliance
**What**: Privacy policy, terms of service, data handling  
**TODO**:
```
[ ] Create /privacy route with privacy policy
[ ] Create /terms route with terms of service
[ ] Ensure form data handling complies with GDPR (if EU traffic)
[ ] Add privacy policy link to footer
[ ] Legal review of:
    [ ] Service descriptions (no false claims)
    [ ] Recruitment copy (honest, no aspirational guarantees)
    [ ] Testimonials (if added)
    [ ] Pricing (if shown)
```

---

## Lower-Priority (Nice to Have)

### 10. WhatsApp Business API (Enhancement)
**What**: Automated WhatsApp replies instead of manual wa.me/ link  
**Status**: Not critical (wa.me/ link works fine)  
**TODO**:
```
[ ] Apply for WhatsApp Business API access
[ ] Integrate with form backend (send message to WhatsApp when form submitted)
[ ] Set up auto-reply templates
[ ] Test message delivery
```

---

### 11. Error Tracking (Optional)
**What**: Monitor production errors in real-time  
**Providers**: Sentry ($29/mo), Datadog, LogRocket  
**TODO**:
```
[ ] Choose provider
[ ] Set SENTRY_DSN environment variable
[ ] Initialize error boundary in root layout
[ ] Test error reporting
[ ] Set up alerts for critical errors
```

---

### 12. Automated Testing (Optional)
**What**: End-to-end tests for forms, navigation  
**Status**: Not required for launch, but recommended for maintenance  
**Tools**: Cypress, Playwright  
**TODO**:
```
[ ] Write tests for form submissions
[ ] Write tests for page navigation
[ ] Write tests for mobile responsiveness
[ ] Run tests in CI/CD pipeline
```

---

## Verification Checklist (Day Before Launch)

```
[ ] All forms tested and working
[ ] Map embed loads correctly
[ ] Images display with duotone effect
[ ] WhatsApp FAB appears on all routes
[ ] Lighthouse audit ≥ 90 (all metrics)
[ ] Keyboard navigation works
[ ] Mobile responsive (375px, 768px, 1280px)
[ ] No console errors
[ ] Analytics tracking fires
[ ] Domain resolves to Vercel
[ ] SSL certificate valid
[ ] Sitemap submitted to Google Search Console
[ ] Email service responds correctly
[ ] Copy reviewed for typos and accuracy
```

---

## Timeline Estimate

| Task | Effort | Owner |
|------|--------|-------|
| Email integration | 4–6 hours | Backend Dev |
| Google Maps | 1–2 hours | Frontend Dev |
| Image sourcing | 8–16 hours | Designer/Content |
| Lighthouse fixes | 2–4 hours | Frontend Dev |
| Domain + Vercel setup | 1–2 hours | DevOps |
| Analytics setup | 1 hour | Frontend Dev |
| Manual testing | 4–6 hours | QA |
| Legal review | 2–4 hours | Legal |
| **Total** | **23–41 hours** | **Cross-functional** |

---

## Questions?

**Contact**: kwiringirajb@yahoo.com | +256-787-287798

---

**Next Step**: Begin with items 1–3 (critical path). Test thoroughly before launch.
