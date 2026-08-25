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
