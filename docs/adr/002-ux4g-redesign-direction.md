# ADR-002: UX4G-Based Redesign Direction

**Date:** 2026-08-25
**Status:** Accepted (supersedes the design-philosophy line in ADR-001/CONTEXT.md that said "fintech warmth, not government cold")

## Context

The current UI (generic shadcn/ui, 11 Radix-based components, ad-hoc saffron/navy) was judged not unique enough. A prior full redesign attempt (commits `58cc149`/`ede5df9`: sidebar nav, Lucide icons, language dropdown, AI chat, gradients) was built successfully — 15/15 pages, build passing — and then entirely reverted (`70abb97`) on taste alone, not a technical failure. That revert is why this decision is being recorded explicitly rather than re-attempted ad hoc.

## Decision

Redesign MeraPF around **UX4G** (India's official Government of India design system, MeitY/NeGD-branded, ships as `ux4g-web-components` with Next.js App Router support), with these constraints:

1. **Visual identity**: adopt UX4G's actual component look and tokens (not just accessibility patterns), paired with a tricolor-inspired palette (saffron `#FF9933` primary, existing navy `#1A237E` secondary, green reserved for success/positive-balance states only — not a general brand color).
2. **Branding**: institutional-but-honestly-branded, not official-mimicry. No Ashoka Chakra/national emblem, no "Government of India" wordmark styling, "MeraPF" branding stays prominent, persistent "unofficial demo" badge. This satisfies both the "government-compliant" goal and `CLAUDE.md`'s existing "NOT an official product, no government logos" constraint.
3. **Component integration**: hybrid, not full replacement. `ux4g-web-components` supplies tokens plus simple/static components (buttons, badges, inputs, nav/header/footer, tables). Existing Radix primitives (Dialog, Tabs, Toast, Slider, Progress) are kept and restyled with UX4G tokens rather than replaced, to avoid running two competing DOM-behavior runtimes on complex widgets under Next.js SSR/hydration.
4. **Shell structure**: desktop uses a full UX4G portal shell (header, breadcrumbs, footer — no persistent sidebar). Mobile keeps the existing sticky bottom nav (UX4G-restyled) rather than switching to an off-canvas portal pattern, since MeraPF has only ~6 nav destinations.
5. **Uniqueness layer**: since UX4G is a shared system across government portals, distinctiveness comes from a layer on top, not the system itself — a recurring tricolor motif (e.g. saffron→white→green status/progress indicator reused across passbook/claims/EDLI), a distinctive icon/illustration style, a differentiated AI-assistant interaction pattern, and motion/micro-interactions UX4G doesn't ship with.
6. **Philosophy split**: the shell reads institutional/UX4G; the interior app experience (dashboard cards, AI assistant, balance hero) stays warm and fintech-native. `CONTEXT.md`'s Design Philosophy section was updated accordingly.

### Considered options

- **Full UX4G mimicry** (literal flag colors + Chakra imagery + GoI wordmark) — rejected: crosses into official-government misrepresentation risk on a hackathon submission.
- **Ignore UX4G, build a fully original system** — rejected: loses the "government-compliant, more credible than EPFO" goal that motivated finding UX4G in the first place.
- **Full replacement of Radix with `ux4g-web-components`** — rejected: two DOM-behavior runtimes fighting over complex widgets (modals, tabs, toasts) under Next.js App Router is a real hydration/accessibility regression risk for marginal visual gain over restyling.
- **App-dashboard shell (sidebar/bottom-nav) throughout, UX4G for tokens only** — this is what the reverted spec did; explicitly not repeated on desktop in favor of the more institutional portal shell, per user direction.

## Addendum (2026-08-25): verification of `ux4g-web-components`

Point 3 above (hybrid integration) was decided before the package itself was verified. Checked directly against the npm registry and the unpacked tarball:

- **Real package**: `ux4g-web-components@1.0.13`, published 6 days prior by the official `ux4g.npm` / `digitalindia.gov.in` maintainer. Matches the docs site.
- **License**: README states MIT (badge + footer). `package.json` has no `license` field, which makes `npm view` report "Proprietary" — a metadata gap on the publisher's side, not an actual restriction. Not a blocker.
- **Runtime**: uses event delegation ("no per-element binding needed"), not a one-shot DOM scan — should survive Next.js App Router client-side route transitions without extra wiring. Architecturally sound for a SPA; still needs empirical confirmation (see execution plan's Phase 0 spike).
- **Blocker found**: the only CSS export (`ux4g-web-components/styles.css`) is a single monolithic file — 7.8MB uncompressed, measured at **~4.0MB gzip / ~3.0MB brotli**, all 50+ components and every icon/font bundled together, no partial/tree-shakeable import. This conflicts directly with `CLAUDE.md`'s "< 3 seconds load on 3G" constraint.
- **Resolution**: add a build-time PurgeCSS/PostCSS pass scanning the app's JSX for `ux4g-*` class usage, stripping the bundle to only what MeraPF actually uses, with a safelist for classes the runtime injects dynamically (open/active/expanded states) rather than ones appearing literally in source. Validated in the execution plan's Phase 0 spike before the rest of the plan proceeds. **Fallback**, if purging can't hit a reasonable size budget: drop the npm package entirely and hand-port UX4G's published token values into `tailwind.config.ts` instead (the option originally rejected when this ADR was first written, now the explicit contingency).

## Addendum (2026-08-25): Phase 0 spike results — PASS, contingency not needed

`.scratch/009-ux4g-integration-spike.md` executed on branch `feature/ux4g-integration-spike`. All acceptance criteria met:

- **Install**: `ux4g-web-components@1.0.13` installs cleanly, zero peer-dependency conflicts with Next 14/React 18, zero vulnerabilities traced to the package itself.
- **SSR boundary**: CSS linked via a plain `<link rel="stylesheet">` in `app/layout.tsx` `<head>`; runtime booted via `components/ux4g-runtime.tsx`, a client component that dynamically imports `ux4g-web-components/runtime` and calls `initRuntime()` in a `useEffect`. No hydration mismatch warnings, zero console errors.
- **Event delegation survives client-side navigation**: confirmed with a real browser (Playwright) — opened a UX4G dropdown and modal on `/spike-a`, clicked a `next/link` to `/spike-b` (network trace confirmed it was an RSC fetch, not a hard reload), then opened the same components on `/spike-b` with no re-initialization needed. Runtime genuinely uses event delegation as documented, not a one-shot DOM scan.
- **CSS bundle, real numbers**: the root cause of the original 7.8MB (~3-4MB compressed) blocker was **not** the component CSS — it was `@font-face` blocks, 92% of the file (7.3MB of 7.8MB): "Noto Sans" / "Noto Sans Display" (4.67MB, entirely redundant — the project already loads Inter + Noto Sans Devanagari via `next/font`) and 5 Material Icons style variants (2.68MB, of which only "Outlined" is used anywhere in UX4G's own documented examples). `scripts/purge-ux4g-css.mjs` now: (1) strips the 6 unused `@font-face` blocks by font-family name, (2) runs class-based PurgeCSS scanning `.tsx` content with a safelist for generic runtime-injected state classes (`is-open`, `is-active`, `is-selected`, etc. — found by grepping the vendor CSS directly, since PurgeCSS's content-scan can never find a class our own JSX never writes literally). Result: **7987.6 KB → 524.4 KB uncompressed (93.4% reduction) → 253 KB gzip**. `app/globals.css` repoints `--ux4g-font-family-base`/`-display` at the project's existing Inter/Noto Sans Devanagari variables instead of leaving them to fall back to generic sans-serif.
- **Build**: `npm run build` passes, all 17 routes (14 real + 2 spike + not-found) generate successfully.

**Verdict: proceed with the hybrid install (Q3/point 3), contingency (hand-ported tokens, no npm package) not needed.** Remaining known cost: ~253KB gzip is still real weight to add to first-load JS/CSS budget on top of the app's own bundle — worth checking against the "<3s on 3G" target with the full app (not just spike routes) once #011 is built, and worth revisiting whether the icon font can become inline SVGs later to shave the last ~200KB, but not a blocker for proceeding.

Artifacts from this spike carried forward into #011: `components/ux4g-runtime.tsx`, `scripts/purge-ux4g-css.mjs`, the `app/globals.css` font-token override, the `<link>` wiring in `app/layout.tsx`. The `app/spike-a` and `app/spike-b` throwaway routes were deleted once findings were recorded.

## Addendum (2026-08-25): #011 reference build — two integration gotchas

`components/app-shell.tsx` and `app/dashboard/page.tsx` rebuilt for real (UX4G portal shell: header/nav/breadcrumb/footer, no sidebar; Guided Journey dashboard direction from #010). Verified live with Playwright across 375px/390px/768px/1280px — no horizontal overflow, no console errors, all other pages using `AppShell` unaffected. Two non-obvious UX4G integration bugs found and fixed, worth recording since they'll recur on any future UX4G component work:

1. **UX4G's own component classes can beat Tailwind's `hidden`/responsive-display utilities.** UX4G groups shared layout rules under `:is(...)` selectors that set `display` explicitly — e.g. `.ux4g-icon-btn{display:inline-flex}` and `:is(.ux4g-tag-tonal-primary,.ux4g-tag-tonal-warning){display:flex}`. A Tailwind `hidden md:inline-flex` on the *same element* as a `ux4g-*` class loses the cascade tie (both are effectively single-class specificity; load order decides) — the element stays visible on mobile, which caused a real page-level horizontal-overflow bug (a `hidden` notification icon-button was still rendering at 40px wide past the viewport edge). **Fix pattern**: never put a Tailwind display/visibility utility on the same element as a `ux4g-*` class — wrap it in a plain element instead (`<span className="hidden md:inline-flex"><button className="ux4g-icon-btn ...">`). Applied in `AppShell` for the notification button and the "Unofficial Demo" tag.
2. **UX4G's own README examples don't always match what its compiled CSS expects.** The README's Breadcrumb example (`<nav class="ux4g-breadcrumb ux4g-breadcrumb-divider"><a/><a/><span/></nav>`) renders with no divider at all — the actual divider rule is `.ux4g-breadcrumb-divider .ux4g-breadcrumb-item + .ux4g-breadcrumb-item::before{content:"›"}`, which needs `<li className="ux4g-breadcrumb-item">` siblings inside a list, not bare `<a>`/`<span>` children. Fixed by using the structure the CSS actually targets (verified by grepping the vendor stylesheet directly, not trusting the README). Worth checking any other UX4G component against its real CSS selectors before shipping, rather than copying README snippets verbatim.

Also confirmed: the mobile bottom nav's 48px tap targets, the tricolor journey-path motif, and the per-card AI tip tag (EDLI: "Most miss this!") all render as designed. Language toggle needed responsive padding/gap tightening (`px-1.5`/`gap-0.5` below `sm:`) to fit 3 language pills in the header without contributing to page-level overflow at 375px.

## Consequences

- `CONTEXT.md`'s original "fintech warmth, not government cold" framing no longer holds as a blanket rule — it now applies to the interior experience only, not the shell.
- Rollout is phased (shell + Dashboard first as reference implementation, sign-off, then remaining 8 pages) rather than big-bang, given the deadline (2026-08-28 8PM IST) and the cost of a second full revert if the direction is wrong.
- Language support stays at Hindi/English/Marathi — not expanded to the 8-language set the reverted spec added, to protect scope against the deadline.
- Design exploration uses `design-shotgun` (variants of the Dashboard) → `design-html` (finalize into code), rather than committing to pixel-level decisions without a comparison step.
