---
labels: [ready-for-agent]
---

# UX4G Integration Spike

## What to build

A throwaway spike (not production code) that proves `ux4g-web-components@1.0.13` actually works in this Next.js 14 App Router project before any real redesign work starts on top of it. See `docs/adr/002-ux4g-redesign-direction.md` addendum for why this is a gate, not a formality — the package was verified to exist and be MIT-licensed, but its CSS export is a monolithic 7.8MB file with no partial import, which conflicts with the "< 3s on 3G" constraint unless purging works.

End-to-end behavior: `npm install ux4g-web-components`, wire the CSS + runtime import behind a client-component boundary, render a couple of `ux4g-*` classed elements (button, dropdown, modal) on two different routes, add a PurgeCSS pass, measure the result.

## Acceptance criteria

- [ ] Package installs cleanly, no peer-dependency conflicts with Next 14 / React 18
- [ ] CSS + runtime import (`ux4g-web-components/styles.css`, `ux4g-web-components/design-system`) does not break server rendering — confirm correct 'use client' boundary, no hydration mismatch warnings
- [ ] An interactive UX4G component (e.g. dropdown or modal, using its event-delegation runtime) works correctly after a client-side route transition (Next.js `<Link>` navigation) between two routes — not just on hard reload
- [ ] PostCSS/PurgeCSS pass configured to scan `.tsx` files for `ux4g-*` class usage and strip unused CSS from the 7.8MB bundle; safelist added for classes the runtime injects dynamically (open/active/expanded states) that won't appear as literal strings in source
- [ ] Record the purged CSS size (gzip). If it can't get reasonably close to the rest of the app's existing CSS budget, stop and fall back to the tokens-only contingency in ADR-002's addendum instead of proceeding to #010
- [ ] Findings (pass/fail, measured sizes, any gotchas) written back into `docs/adr/002-ux4g-redesign-direction.md`

## Blocked by

None — this is the first step.

## Result

Done, 2026-08-25, on branch `feature/ux4g-integration-spike`. All acceptance criteria passed — full findings recorded in `docs/adr/002-ux4g-redesign-direction.md` addendum. Summary: package installs clean, runtime (event delegation) survives client-side route transitions verified with a real browser, and the CSS-bundle blocker was root-caused to unused `@font-face` data (92% of the file) rather than component CSS — purge script now gets it to 253KB gzip. Verdict: proceed with #010/#011 using the real npm package; the tokens-only fallback is not needed.
