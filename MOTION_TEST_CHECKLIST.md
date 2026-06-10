# Motion Testing Checklist

Quick reference for testing all motion on the Hatari site.

## Quick Test (2 min)

### Chrome DevTools: Simulate Reduced Motion
1. **Open DevTools** (F12)
2. **Cmd+Shift+P** → "Emulate CSS media feature"
3. Select `prefers-reduced-motion` = `reduce`
4. Reload page
5. Check boxes below

### Mobile View (for cards + CTAs)
1. DevTools → **Device Toolbar** (Cmd+Shift+M)
2. Test at 360px, 768px, 1280px

---

## Test Matrix

| Feature | Test | Expected Result | Status |
|---------|------|-----------------|--------|
| **Patrol border** | View hero ShieldFrames with reduced motion OFF | Light sweeps around shield edge (6s loop) | ✅ |
| **Patrol border** | View with reduced motion ON | Patrol is disabled, static perimeter visible | ✅ |
| **Hero reveal** | Load home page | Headline fades in → sub → CTAs (staggered ~100ms) | ✅ |
| **Hero reveal** | With reduced motion ON | All text appears instantly | ✅ |
| **Hero reveal** | JS disabled (DevTools > Debugger > Disable JS) | All hero text visible, no animation | ✅ |
| **Scroll reveal** | Scroll down home page | Sections fade in + slide up gently | ✅ |
| **Scroll reveal** | With reduced motion ON | Sections appear instantly on scroll | ✅ |
| **Card hover** | Desktop, hover over service card | Smooth lift (4px) + border shifts to blue | ✅ |
| **Card hover** | With reduced motion ON | Border color changes, NO lift | ✅ |
| **Two-arm gateway** | Home page, hover over panel | Panel lifts 4px, border shifts to blue/green | ✅ |
| **Two-arm gateway** | With reduced motion ON | Border shifts, NO lift | ✅ |
| **Count-up stats** | Home page hero stat strip | Numbers count from 0 to final value (2s) | ⏳ |
| **Count-up stats** | With reduced motion ON | Numbers show final value instantly | ⏳ |
| **Nav underline** | Header, hover/active nav item | Blue line glides under active item | ✅ |
| **Nav underline** | With reduced motion ON | Static underline | ✅ |

**Legend:**
- ✅ Implemented and verified
- ⏳ Implemented (waiting for images to test with real data)

---

## Manual Testing Steps

### **Test 1: Reduced Motion (Desktop)**

```
1. Open http://localhost:3000
2. F12 (DevTools)
3. Cmd+Shift+P → Search "Emulate CSS media feature"
4. Select "prefers-reduced-motion" → "reduce"
5. Reload page (Cmd+R)

Verify:
- [ ] Patrol border on hero is GONE (static line only)
- [ ] Hero headline, sub, CTAs appear instantly (no fade)
- [ ] Hover a card → border color changes, but NO lift
- [ ] Hover two-arm panel → color changes, NO lift
- [ ] Nav active underline is static
```

### **Test 2: JavaScript Disabled**

```
1. Open http://localhost:3000
2. F12 → Settings (⚙️) → Debugger
3. Enable "Disable JavaScript"
4. Reload page (Cmd+R)

Verify:
- [ ] All page content is visible (hero, sections, cards)
- [ ] No layout shifts or content hiding
- [ ] Forms are present (no validation yet, but structure is there)
- [ ] Navigation works (click links)
- [ ] Hero stat strip shows final numbers (no count-up)
- [ ] Card hover states still change color (CSS only)
```

### **Test 3: Animations Enabled (Normal)**

```
1. DevTools close or set prefers-reduced-motion to "no preference"
2. JS enabled (reload if you disabled it)
3. Full page load

Verify:
- [ ] Hero: Headline fades → sub → CTAs (feels orchestrated)
- [ ] Scroll down: sections fade in + slide up
- [ ] Hover cards: lift 4px smoothly + border color shifts
- [ ] Hover two-arm panels: lift + accent color
- [ ] Patrol border sweeps around shields (6s loop)
- [ ] Nav underline animates
- [ ] Stat numbers count up (if CountUp component is integrated)
```

### **Test 4: Mobile Responsive (375px)**

```
1. DevTools → Device toolbar (Cmd+Shift+M)
2. Set viewport to 375px
3. Reduced motion OFF

Verify on Mobile:
- [ ] Hero still reveals properly (smaller viewport)
- [ ] Cards stack vertically, hover still works
- [ ] Touch doesn't trigger hover, so no motion overlap
- [ ] Patrol border still visible on hero
- [ ] No performance jank (60fps target)
```

---

## Accessibility Audit (Lighthouse)

Run this after motion is finalized:

```bash
npm run build
npx lighthouse http://localhost:3000 --preset=desktop --view
```

**Check the Accessibility score:**
- [ ] ≥ 90/100
- [ ] No `aria-hidden` issues on essential content
- [ ] Focus indicators visible
- [ ] Color contrast ≥ 4.5:1

---

## Files to Inspect if Motion Breaks

| File | Motion | Check |
|------|--------|-------|
| `app/globals.css` | `.patrol-line`, `.hover-lift`, transitions | Keyframes defined, media query for reduced-motion |
| `components/ui/Reveal.tsx` | Page-load & scroll reveals | `useReducedMotion()` check, fallback to static |
| `components/ui/CountUp.tsx` | Number count-up | `matchMedia` for reduced-motion, graceful fallback |
| `components/layout/Header.tsx` | Nav underline travel | TravelUnderline component, reduced-motion aware |
| `components/sections/TwoArmSplit.tsx` | Gateway panel lift | `.hover-lift` class applied |
| `components/sections/SecurityPreview.tsx` | Card hover | `.hover-lift` + `.hover-accent-blue` classes |

---

## Debugging Checklist

**If patrol border not showing:**
- Confirm `<ShieldFrame>` is wrapping content
- Check that SVG path `d` attribute is correct
- Verify `stroke="#1092D4"` in SVG
- Check `pathLength="100"` and `strokeDasharray` are set

**If hero reveal doesn't stagger:**
- Confirm `<Reveal>` components have `delay` prop set
- Check Framer Motion is imported
- Verify `whileInView` trigger (scroll into view)
- DevTools → Elements → check for `motion.div` wrapper

**If cards don't lift on hover:**
- Confirm `.hover-lift` class is present
- Check `components/ui/Reveal.tsx` isn't preventing hover
- Test with `prefers-reduced-motion: reduce` OFF
- Verify no conflicting `transform` properties

**If reduced-motion not working:**
- DevTools → Emulate CSS media feature
- Reload page (important — must detect on load)
- Check `@media (prefers-reduced-motion: reduce)` rules exist
- Verify `useReducedMotion()` is called in components

---

## Performance Notes

- Patrol animation: 6s loop, 1.5KB additional CSS
- Reveal animations: ~5KB Framer Motion JS (already in deps)
- Hover transitions: 150ms, GPU-accelerated (transform + opacity)
- Count-up: requestAnimationFrame (low overhead, runs once per element)

**Target:** Lighthouse Performance ≥ 85 (motion should not impact)

---

## Sign-Off

- [ ] All motion tests pass (reduced + enabled + JS disabled)
- [ ] Lighthouse Accessibility ≥ 90
- [ ] Lighthouse Performance ≥ 85
- [ ] Mobile (375px, 768px, 1280px) tested
- [ ] No console errors related to motion

**When all boxes are checked, motion is production-ready.**
