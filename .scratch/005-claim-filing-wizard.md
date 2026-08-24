---
labels: [ready-for-agent]
---

# 4-Step Claim Filing Wizard with KYC Verification

## What to build

Build the 4-step claim filing wizard that guides users through filing a PF claim without ever showing form numbers. Steps: 1) Claim type (auto-selected from eligibility checker), 2) Verify KYC details (auto-verified in mock), 3) Amount & purpose with AI tip, 4) Review & submit. On submission, generate a mock claim ID and show success screen with ETA.

End-to-end behavior: User comes from eligibility checker, goes through 4 simple steps (type already chosen, KYC pre-verified, enters amount with AI warning about interest impact, reviews and submits), gets a claim ID (CLM-2026-08-0042) with ETA of 3-5 business days.

## Acceptance criteria

- [ ] 4-step wizard with progress indicator (Step X of 4)
- [ ] Step 1: Claim type auto-selected from eligibility checker, user can change
- [ ] Step 2: KYC verification display (Aadhaar, PAN, Bank — all verified with checkmarks)
- [ ] Step 3: Amount input with slider, max amount shown, AI tip about interest impact
- [ ] Step 4: Summary review (type, amount, bank, ETA) + self-declaration checkbox + submit
- [ ] Success screen: claim ID, ETA, what happens next, 'Track Claim' button
- [ ] Mock claim generation: creates claim object, saves to state, shows in claims list
- [ ] Form validation with Zod (amount > 0, amount <= max, declaration checked)
- [ ] Animations: step transitions slide horizontally
- [ ] Back button to revisit previous steps without losing data
- [ ] Responsive: full-width form on mobile

## Blocked by

#004 (eligibility checker)
