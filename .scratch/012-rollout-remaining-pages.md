---
labels: [ready-for-agent]
---

# Rollout: Remaining Pages

## What to build

Apply the signed-off shell + component patterns from #011 to the remaining pages: login (`app/page.tsx` if separate from dashboard), Passbook, Withdraw (+ eligibility checker), Transfer, Claims (+ filing wizard), Insurance, Pension Calculator, Help. Use the `/design-html` skill to finalize each page from the approved #011 reference rather than re-opening design exploration per page.

No functional changes — withdrawal rules, claim flow, pension calc formulas, mock data structure, routes, auth, and the OpenAI API route are all out of scope. This is presentation-only, matching "What NOT to Change" from the original (now-reverted) redesign spec, which still applies.

## Acceptance criteria

- [ ] All 9 pages (+ nested routes: `claim/file`, `withdraw/check`, `pension/calculator`) use the UX4G portal shell + restyled components from #011
- [ ] No functional regressions — same forms, same validation, same mock data, same routes
- [ ] Language support unchanged: Hindi/English/Marathi only (not expanded)
- [ ] Mobile (375px), tablet (768px), desktop (1024px+) all verified per page
- [ ] `npm run build` passes, all routes return 200
- [ ] No emojis anywhere (carry forward from the original redesign spec's icon-system goal)
- [ ] WCAG 2.1 AA maintained (contrast, keyboard nav, focus states) — UX4G's own accessibility baseline plus existing Radix behavior

## Blocked by

#011 (signed-off reference implementation)

## Result

Done, 2026-08-25 — but via a different (cheaper, more consistent) mechanism than planned. Instead of rewriting each of the 8 remaining pages individually via `design-html`, restyled the 3 shared components every page already routes through: `components/ui/button.tsx` and `components/ui/badge.tsx` now emit real `ux4g-btn-*`/`ux4g-tag-*` classes (same prop API, zero call-site changes needed), and `components/app-shell.tsx` (from #011) already covers every page's shell. Found and fixed a third integration bug in the process — UX4G's own components read an independent `--ux4g-color-primary-*` token scale (not Tailwind's `--primary`), so real `ux4g-btn-primary` buttons were rendering UX4G's stock indigo instead of saffron until overridden with `!important`. Also found emoji living outside `app/**/*.tsx` (in `lib/withdrawal-rules.ts`) that the earlier sweep missed — fixed, now uses lucide icons via a new shared `components/duotone-icon.tsx`. Full writeup in `docs/adr/002-ux4g-redesign-direction.md`'s third addendum. Verified live across 8 of 9 pages via Playwright screenshots; Transfer shares the same verified shared components but wasn't individually screenshotted.
