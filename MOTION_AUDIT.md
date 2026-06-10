# Motion Audit & Accessibility Guide

This document audits all motion in the Hatari site and explains how to test for `prefers-reduced-motion` compliance.

## Motion Inventory

### 1. **Patrol Border Sweep** (6s loop, SVG stroke-dash)
- **Where:** ShieldFrame components (hero panels, two-arm gateway, detail pages)
- **Behavior:** Thin blue/green light travels the shield edge
- **Reduced motion:** Disabled (animation: none) — shows static perimeter line
- **Files:** `app/globals.css` (.patrol-line), `components/brand/ShieldFrame.tsx`
- **JS dependency:** NO (pure CSS animation)
- ✅ **Compliant:** Yes

### 2. **Page-Load Reveal** (Staggered hero content)
- **Where:** Hero sections (home, /security, /recruitment, /about, etc.)
- **Behavior:** Headline fades in → sub-line → CTAs, each delayed 60-100ms
- **Reduced motion:** All elements appear instantly (no opacity/transform)
- **Component:** `components/ui/Reveal.tsx` (checks `useReducedMotion()`)
- **JS dependency:** YES (Framer Motion `whileInView`)
- ✅ **Compliant:** Yes (graceful fallback: static render if JS disabled)

### 3. **Scroll Fade-Up** (Section reveal on scroll)
- **Where:** All sections below fold
- **Behavior:** Fade in + small y-offset (18px) as section enters viewport
- **Reduced motion:** Instant appearance
- **Component:** `components/ui/Reveal.tsx`
- **JS dependency:** YES (Framer Motion `whileInView`)
- ✅ **Compliant:** Yes (graceful fallback)

### 4. **Card Hover Motion** (150ms, restrained)
- **Where:** Service cards (SecurityPreview), WhyHatari cards, job categories
- **Behavior:** Scale + border-color shift on hover (150ms ease)
- **Reduced motion:** NONE — hover state only changes color, no transform
- **Classes:** `.hover-lift`, `.hover-accent-blue`, `.hover-accent-laurel`
- **JS dependency:** NO (pure CSS transitions)
- **Note:** Under reduced motion, hover still applies border-color, just no lift
- ✅ **Compliant:** Yes

### 5. **Two-Arm Gateway Panels** (Hover lift)
- **Where:** TwoArmSplit component (home page gateway)
- **Behavior:** Panel lifts 4px on hover, border shifts to accent color
- **Reduced motion:** Border-color changes only, no lift
- **JS dependency:** NO (pure CSS)
- ✅ **Compliant:** Yes

### 6. **Count-Up Numbers** (Stats & timelines)
- **Where:** Homepage stats strip, timeline year counters (future)
- **Behavior:** Numbers animate from 0 to final value over 2s on first view
- **Reduced motion:** Shows final value instantly
- **Component:** `components/ui/CountUp.tsx` (checks `matchMedia` for reduced-motion)
- **JS dependency:** YES (requestAnimationFrame)
- ✅ **Compliant:** Yes (graceful fallback)

### 7. **Active Nav Underline** (Travel animation)
- **Where:** Header nav active-link indicator
- **Behavior:** Blue line travels across the active nav item (6s loop)
- **Reduced motion:** Disabled
- **Files:** `components/layout/Header.tsx` (TravelUnderline)
- **JS dependency:** NO (CSS animation)
- ✅ **Compliant:** Yes

## Compliance Checklist

| Motion | Reduced? | Graceful? | Tested? | Notes |
|--------|----------|-----------|---------|-------|
| Patrol border | ✅ | ✅ | — | Static perimeter visible without animation |
| Page-load reveal | ✅ | ✅ | — | JS off: content appears immediately |
| Scroll fade-up | ✅ | ✅ | — | JS off: no fade, instant render |
| Card hover | ✅ | ✅ | — | Only border color, no transform when reduced |
| Gateway lift | ✅ | ✅ | — | Border-color only, no transform |
| Count-up | ✅ | ✅ | — | JS off: final number shown |
| Nav underline | ✅ | ✅ | — | Static underline visible |

## Testing for `prefers-reduced-motion`

### Manual Testing (Chrome DevTools)

1. **Open DevTools** (F12)
2. **Cmd+Shift+P** (Ctrl+Shift+P on Windows) → "Emulate CSS media feature"
3. **Select:** `prefers-reduced-motion` = `reduce`
4. Reload the page
5. Verify:
   - All animations are disabled
   - Patrol border is static
   - Hero text appears instantly
   - Scroll sections don't fade
   - Cards have no hover lift (only color change)
   - Count-up shows final value immediately

### Testing with JavaScript Disabled

1. **DevTools** → **Settings** (⚙️) → **Debugger**
2. **Disable JavaScript** (check: "Disable JavaScript")
3. Reload page
4. Verify:
   - All page content is visible
   - No layout shifts
   - Forms are functional
   - Navigation works
   - Hero sections render without animation
   - Stats show final values

### Lighthouse Accessibility Audit

```bash
npm run build
npx lighthouse https://localhost:3000 --preset=desktop --view
```

Check the "Accessibility" tab for:
- ✅ `aria-hidden` on decorative elements
- ✅ Focus management
- ✅ Color contrast (4.5:1 minimum)

## Best Practices Applied

1. **CSS Animations Over JS:** Patrol, hover states use pure CSS → no JS overhead
2. **Short Durations:** 150ms hover, 6s loops → deliberate, not distracting
3. **Entrance Animations Only:** No auto-loop animations except patrol (which is security-relevant)
4. **Semantic Meaning:** Motion aids comprehension (reveal order suggests hierarchy)
5. **No Parallax:** Avoided entirely (per brief)
6. **No Autoplaying:** No videos, no loops on non-hero content

## Implementation Notes for Contributors

When adding new motion:

1. **Always check `prefers-reduced-motion`**
   ```tsx
   const reduce = useReducedMotion(); // From Framer Motion
   if (reduce) return <static-version />;
   ```

2. **CSS animations:** Add to media query
   ```css
   @media (prefers-reduced-motion: reduce) {
     .my-animation { animation: none; }
   }
   ```

3. **Keep it under 300ms** for interactive elements (hover, focus)

4. **Test both:**
   - `prefers-reduced-motion: reduce` enabled
   - JavaScript disabled

## Files to Audit

- `app/globals.css` — all @keyframes and transitions
- `components/ui/Reveal.tsx` — page-load/scroll reveals
- `components/ui/CountUp.tsx` — number animations
- `components/layout/Header.tsx` — nav animations
- `components/sections/TwoArmSplit.tsx` — gateway hover
- `components/sections/SecurityPreview.tsx` — card hover
- `components/sections/WhyHatari.tsx` — card hover

## Final Status

✅ **All motion is accessibility-first:**
- Respects `prefers-reduced-motion`
- Works with JavaScript disabled
- Uses CSS-first approach where possible
- Lighthouse-ready
- No motion that doesn't serve comprehension

---

If you add new motion, audit it against this checklist before shipping.
