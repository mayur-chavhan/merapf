---
labels: [ready-for-agent]
---

# Dashboard Design Exploration (design-shotgun)

## What to build

Not code — a design exploration pass using the `/design-shotgun` skill to generate 3-4 distinct visual directions for the redesigned Dashboard screen (chosen as the reference screen because it exercises the most surface area: shell nav, balance hero, AI assistant bar, scheme cards, EDLI card). Each variant applies the decisions already locked in `docs/adr/002-ux4g-redesign-direction.md`: UX4G portal shell, tricolor-scoped palette (saffron primary / navy secondary / green reserved for success states), the shell-institutional/interior-warm philosophy split, and the uniqueness-layer signature elements (tricolor motif, distinctive icon/illustration style, differentiated AI assistant pattern, motion).

End-to-end behavior: run design-shotgun, get a comparison board of variants, collect structured feedback, land on one approved direction (or an explicit merge of elements from more than one).

## Acceptance criteria

- [ ] 3-4 variants generated, each visibly different (not just color swaps) while honoring the locked constraints (no national emblem/Chakra imagery, no GoI wordmark styling, "MeraPF" branding stays prominent, "unofficial demo" badge present)
- [ ] Variants use real UX4G token values confirmed in #009 (colors, spacing, radius, shadow) where the spike succeeded, or the hand-ported token fallback if #009 fell back to that
- [ ] User reviews and picks one direction (or specifies a merge)
- [ ] Approved direction is the input to #011 (reference build) — captured as a note or screenshot reference, not re-litigated during implementation

## Blocked by

#009 (need to know real token values / whether the npm package or hand-ported tokens are in play)

## Result

Done, 2026-08-25. gstack's `/design-shotgun` AI image generation was unavailable (no OpenAI API key configured for the `design` binary — not in env, `~/.gstack/openai.json`, or the project's `.env.local`); by user's choice, built 3 real static HTML/CSS mockups instead (desktop 1280px + mobile 390px frames each), screenshotted with Playwright, reviewed inline:

- **A) Civic Ledger** — AI woven into the balance hero as an inline strip; thin-outline icons; subtle saffron→white→green underline as a ledger-seal motif.
- **B) Signal Dashboard** — radial saffron→green progress ring around the balance as the tricolor motif; floating AI chat bubble expanding into a panel; rounded-filled icons in colored circles.
- **C) Guided Journey** — vertical stepped tricolor path connecting balance → schemes → actions → claims; per-card contextual AI tips instead of one AI bar; duotone icons.

**Approved direction: C) Guided Journey.** Mockup source: `scripts/purge-ux4g-css.mjs`-adjacent scratch files at `/tmp/.../scratchpad/design-mockups/variant-c-guided-journey.html` (not committed — throwaway HTML mockup, not production code; #011 rebuilds the real thing in Next.js/UX4G/Tailwind, referencing this only for the visual direction).
