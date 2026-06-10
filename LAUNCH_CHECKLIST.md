# Launch Checklist — Hatari Security Services Web App

**Status**: Pre-launch (development complete)  
**Target Date**: 2026-06-15  
**Deployed To**: [Vercel URL — to be confirmed]

---

## 1. FORM BACKENDS & EMAIL INTEGRATION

### 1.1 Recruitment Application Form (`POST /api/apply`)
**File**: `app/api/apply/route.ts`  
**Status**: ⏳ Stubbed (console.log only)

**What's needed**:
- [ ] Choose email service: Resend, SendGrid, AWS SES, or custom SMTP
- [ ] Set environment variables in Vercel (e.g., `RESEND_API_KEY`)
- [ ] Implement email sending in handler
- [ ] Parse form data (includes optional CV file upload, <5MB)
- [ ] Send confirmation email to applicant
- [ ] Forward to operations team/CRM dashboard

**Implementation hints**:
```tsx
// Example (Resend):
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

// Send email
await resend.emails.send({
  from: "noreply@hatarisecurity.ug",
  to: data.email,
  subject: "Application Received — Hatari Security Services",
  html: "...",
});

// Forward to operations
await resend.emails.send({
  from: "noreply@hatarisecurity.ug",
  to: "operations@hatarisecurity.ug",
  subject: "New Recruitment Application",
  html: "...",
});
```

### 1.2 Security Quote Request Form (`POST /api/quote`)
**File**: `app/api/quote/route.ts`  
**Status**: ⏳ Stubbed (console.log only)

**What's needed**:
- [ ] Same email service setup (shared with 1.1)
- [ ] Parse JSON body from form
- [ ] Send confirmation email to requester
- [ ] Create ticket in CRM/ops dashboard (or email to operations)
- [ ] Optional: Auto-schedule follow-up call

**Suggested fields in CRM**:
- Organisation name
- Contact person, phone, email
- Site type (enterprise/government/residential/retail/event)
- Services requested (manned-guarding, k9-units, electronic-security, etc.)
- Number of guards needed (1–500)
- Armed/unarmed preference
- K9 needed? (yes/no)
- Location
- Start date (datetime)
- Threat context / additional notes

---

## 2. MAP EMBED & LOCATION

### 2.1 Contact Page Map
**File**: `app/contact/page.tsx` (currently embedded with placeholder)  
**Status**: ⏳ Placeholder iframe

**What's needed**:
- [ ] Get Google Maps API key from Google Cloud Console
- [ ] Add key to Vercel environment variables: `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
- [ ] Update iframe URL with real key and coordinates

**Coordinates**:
- **Kampala Office**: 0.3472° N, 32.5825° E
- **P.O. Box**: 145327, Kampala, Uganda

**Implementation**:
```tsx
const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const mapUrl = `https://www.google.com/maps/embed?pb=...&key=${apiKey}`;
```

---

## 3. IMAGE ASSETS

### 3.1 Real Photography
**Files**: `/public/img/*.jpg`  
**Status**: ⏳ All placeholder SVGs

**What's needed**:
- [ ] Generate or source images per `/public/img/ART_DIRECTION.md`
- [ ] Categories:
  - Hero images (2–3 security officer, recruitment worker, office)
  - Service detail pages (5 images: manned-guarding, k9, electronic, etc.)
  - Job category thumbnails (8 images: domestic, hospitality, cleaning, etc.)
  - Team/company photos (about page, testimonials)

**Naming convention**:
- `/public/img/hero-security-officer.jpg`
- `/public/img/service-manned-guarding.jpg`
- `/public/img/category-domestic.jpg`

**Art direction**:
- 16:9 aspect ratio (unless noted)
- Minimal compression, detail preserved for duotone
- Professional, on-brand aesthetic
- See `/public/img/ART_DIRECTION.md` for detailed prompts

**Automation**:
- [ ] Use DALL-E 3, Midjourney, or Unsplash
- [ ] Batch process through duotone filter (CSS applied automatically)
- [ ] Validate file sizes (< 200KB recommended)

---

## 4. ANALYTICS & MONITORING

### 4.1 Google Analytics 4
**Status**: ⏳ Not configured

**What's needed**:
- [ ] Create GA4 property at analytics.google.com
- [ ] Add `gtag` script to root layout (or use `next/script`)
- [ ] Track: page views, form submissions, button clicks, errors
- [ ] Set conversion goals: form completions, WhatsApp clicks

**Implementation**:
```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

### 4.2 Error Tracking (Optional)
**Status**: ⏳ Not configured

**Options**:
- Sentry (recommended: $29/mo, generous free tier)
- Datadog
- LogRocket

---

## 5. SEO & METADATA VERIFICATION

### 5.1 Domain Configuration
**Status**: ⏳ Placeholder URL `hatarisecurity.ug`

**What's needed**:
- [ ] Register domain `hatarisecurity.ug` (or preferred TLD)
- [ ] Update `baseUrl` in `lib/metadata.ts`
- [ ] Update sitemap.xml URLs (currently placeholder)
- [ ] Point DNS to Vercel nameservers
- [ ] Enable HTTPS (automatic on Vercel)

### 5.2 SEO Audit
**What's needed**:
- [ ] Verify sitemap.xml is accessible at `/sitemap.xml`
- [ ] Verify robots.txt at `/robots.txt`
- [ ] Run Google Search Console verification
- [ ] Submit sitemap to Google Search Console
- [ ] Check JSON-LD schema validity (Schema.org validator)
- [ ] Verify og-image displays correctly

---

## 6. ACCESSIBILITY AUDIT

### 6.1 Lighthouse Audit
**Target**: 90+ on all four metrics

**Run**:
```bash
npx lighthouse https://hatarisecurity.ug --preset=desktop --view
```

**Checklist**:
- [ ] Performance ≥ 85
- [ ] Accessibility ≥ 90
- [ ] Best Practices ≥ 90
- [ ] SEO ≥ 90

### 6.2 Manual Accessibility Testing
**What's needed**:
- [ ] Keyboard navigation: Tab through all interactive elements
- [ ] Screen reader: Test with NVDA (Windows) or VoiceOver (Mac)
- [ ] Reduced motion: Emulate `prefers-reduced-motion: reduce` in DevTools
- [ ] Color contrast: Verify all text ≥ 4.5:1 (check with WebAIM)
- [ ] Mobile: Test at 375px, 768px, 1280px viewports

---

## 7. PERFORMANCE OPTIMIZATION

### 7.1 Image Optimization
**What's needed**:
- [ ] Convert images to AVIF (better compression)
- [ ] Verify `<Image>` component lazy-loads below-fold
- [ ] Set appropriate `sizes` props for responsive images
- [ ] Check WebP/AVIF fallbacks in browser

### 7.2 Core Web Vitals
**Targets**:
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

**Monitor with**:
- Chrome DevTools (Lighthouse)
- Google PageSpeed Insights
- Vercel Analytics (if enabled)

---

## 8. SECURITY & COMPLIANCE

### 8.1 GDPR & Privacy
**What's needed**:
- [ ] Create privacy policy page (`/privacy`)
- [ ] Create terms of service page (`/terms`)
- [ ] Ensure form data handling complies with GDPR (if EU traffic)
- [ ] Add cookie banner if using analytics

### 8.2 Secrets Management
**What's needed**:
- [ ] No secrets in `.env.local` or committed to git
- [ ] All API keys stored in Vercel environment variables only
- [ ] Sensitive endpoints validated server-side (no client-side validation only)

---

## 9. DEPLOYMENT & INFRASTRUCTURE

### 9.1 Vercel Configuration
**What's needed**:
- [ ] Connect GitHub repo to Vercel project
- [ ] Enable automatic deployments on push to `main`
- [ ] Set environment variables in Vercel dashboard
- [ ] Configure custom domain
- [ ] Enable preview deployments for pull requests
- [ ] Set up Vercel Analytics (optional, $20/mo)

**Vercel Environment Variables**:
```
RESEND_API_KEY=...
GOOGLE_MAPS_API_KEY=...
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=... (public, safe in browser)
NEXT_PUBLIC_SITE_URL=https://hatarisecurity.ug
```

### 9.2 Build & Deployment
**What's needed**:
- [ ] Test full build locally: `npm run build`
- [ ] Verify production build runs: `npm start`
- [ ] Test Vercel preview deployment
- [ ] Monitor build logs for warnings/errors
- [ ] Set up Slack/email notifications for deployment status

---

## 10. CONTENT & COPY REVIEW

### 10.1 Fact-Check & Legal Review
**What's needed**:
- [ ] Verify company details (address, phone, email)
- [ ] Confirm founding year (1985)
- [ ] Verify service descriptions match reality
- [ ] Ensure recruitment claims are honest (no aspirational guarantees)
- [ ] Have legal review testimonials and claims

### 10.2 Tone & Brand Voice
**What's needed**:
- [ ] All copy follows brand tone (professional, vigilant, not corporate-speak)
- [ ] Service descriptions are specific (not templated)
- [ ] CTAs are clear and actionable
- [ ] No grammatical errors or typos

---

## 11. TESTING & QA

### 11.1 Functional Testing
**What's needed**:
- [ ] All forms submit and validate correctly
- [ ] Form errors display correctly
- [ ] Success messages appear after submission
- [ ] WhatsAppFab appears on all routes and works
- [ ] Navigation links to correct pages
- [ ] Mobile hamburger menu opens/closes

### 11.2 Cross-Browser Testing
**Test on**:
- [ ] Chrome/Chromium (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### 11.3 Performance Testing
**What's needed**:
- [ ] Test on slow 3G (Chrome DevTools throttling)
- [ ] Verify images lazy-load
- [ ] Check font loading doesn't cause layout shift
- [ ] Monitor Time to Interactive (TTI)

---

## 12. LAUNCH DAY

### Pre-Launch (1 hour before)
- [ ] Final Lighthouse audit
- [ ] Verify all forms working
- [ ] Check analytics integration
- [ ] Verify map embed displays
- [ ] Test WhatsApp widget
- [ ] One final mobile check (375px)

### Launch
- [ ] Announce on social media
- [ ] Send email to stakeholders
- [ ] Monitor Vercel analytics for traffic
- [ ] Monitor error logs for issues
- [ ] Be ready to rollback if critical issues

### Post-Launch (24 hours)
- [ ] Check Google Search Console for crawl errors
- [ ] Verify sitemap submitted and indexed
- [ ] Monitor form submissions (check CRM/email)
- [ ] Verify WhatsApp notifications working
- [ ] Check for any JavaScript console errors

---

## Summary Table

| Item | Status | Owner | Due Date |
|------|--------|-------|----------|
| Email backends (apply + quote) | ⏳ TODO | Backend Dev | 2026-06-12 |
| Google Maps API | ⏳ TODO | DevOps | 2026-06-12 |
| Image assets (sourcing) | ⏳ TODO | Designer | 2026-06-13 |
| Lighthouse audit (fix issues) | ⏳ TODO | Frontend | 2026-06-13 |
| Domain registration & DNS | ⏳ TODO | DevOps | 2026-06-12 |
| Vercel deployment setup | ⏳ TODO | DevOps | 2026-06-12 |
| Analytics integration | ⏳ TODO | Frontend | 2026-06-14 |
| Legal review (copy + privacy) | ⏳ TODO | Legal | 2026-06-14 |
| QA testing (manual) | ⏳ TODO | QA | 2026-06-14 |
| Final launch check | ⏳ TODO | Tech Lead | 2026-06-15 |

---

**Questions?** Contact: kwiringirajb@yahoo.com | +256-787-287798
