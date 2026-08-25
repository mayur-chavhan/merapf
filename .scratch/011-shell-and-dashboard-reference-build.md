---
labels: [ready-for-agent]
---

## Result

Done, 2026-08-25. Full findings and two integration gotchas (UX4G component classes beating Tailwind's `hidden` utility on the same element; UX4G's own README breadcrumb example not matching its real CSS) recorded in `docs/adr/002-ux4g-redesign-direction.md` addendum. Verified live with Playwright (not just build passing): logged in, screenshotted at 375px/390px/768px/1280px, confirmed zero horizontal overflow, zero console errors, breadcrumb divider renders, tricolor journey-path + per-card AI tip tag render, mobile bottom nav pinned correctly, other pages (spot-checked Passbook) unaffected by the shell changes. Ready for #012 rollout.

# Shell + Dashboard Reference Build

## What to build

Rebuild `components/app-shell.tsx` and `app/page.tsx`/`app/dashboard/page.tsx` as the reference implementation for the whole redesign, per the approved direction from #010 and the decisions in `docs/adr/002-ux4g-redesign-direction.md`.

Desktop: full UX4G portal shell — header, breadcrumbs, footer, no persistent sidebar. Mobile: keep the sticky bottom nav, restyled with UX4G tokens rather than replaced. Components: UX4G-supplied (`ux4g-*` classes) for buttons/badges/inputs/nav/header/footer/tables; existing Radix primitives kept and restyled with UX4G tokens for Dialog/Tabs/Toast/Slider/Progress. Icons: UX4G's native icon set inside UX4G-supplied structural components, `lucide-react` for interior/signature elements (AI assistant, dashboard action cards, status indicators). Colors: India Saffron `#FF9933` primary, navy `#1A237E` secondary, green reserved for success/positive-balance states only, tricolor motif as a recurring functional element (not decorative flag stripes).

## Acceptance criteria

- [ ] Desktop (1024px+): UX4G portal shell renders correctly, no persistent sidebar, breadcrumbs present
- [ ] Mobile (375px): sticky bottom nav present, UX4G-restyled, 48px tap targets maintained
- [ ] Tablet (768px): no horizontal scroll, sensible breakpoint behavior between mobile and desktop shells
- [ ] Dashboard matches the approved #010 direction: balance hero, 3-scheme breakdown, EDLI card, AI assistant bar, quick actions, active claims preview, "did you know" tip — all present, none regressed from current functionality
- [ ] Tricolor motif appears as a functional element (e.g. status/progress indicator), not purely decorative
- [ ] "Unofficial demo" badge visible, no national emblem/Chakra imagery, no Government of India wordmark styling
- [ ] Radix-based interactive components (Dialog, Tabs, Toast, Slider, Progress) still work correctly, now restyled with UX4G tokens — no regressions in keyboard nav / focus trapping
- [ ] `npm run build` passes, `npm run type-check` passes
- [ ] Measured page-weight/load time doesn't regress past the "< 3s on 3G" budget from `CLAUDE.md` (carry forward the CSS purge from #009)
- [ ] User signs off on this as the reference before #012 proceeds

## Blocked by

#009, #010
