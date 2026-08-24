---
labels: [ready-for-agent]
---

# Claim Status Tracker with Visual Progress & AI Explanations

## What to build

Build the claims listing page showing active and past claims with visual progress bars (6 stages), AI-explained status text, ETA, and settlement time for past claims.

End-to-end behavior: User taps 'Claims' from dashboard or bottom nav, sees their active claim (CLM-2026-08-0042) with a 6-stage progress bar (Filed → Received → Processing → Approved → Disbursing → Settled), an AI explanation of what's happening, and ETA. Past claims show settlement time ('4 days', '8 days').

## Acceptance criteria

- [ ] Active claims section with visual 6-stage progress bar (Filed/Received/Processing/Approved/Disbursing/Settled)
- [ ] Each stage shows date or ETA
- [ ] AI explanation card: plain-language status with ETA and next steps
- [ ] Auto-settlement indicator for claims < ₹5 lakh
- [ ] Past claims section: claim ID, type, amount, settled date, settlement duration
- [ ] Download receipt button (mock PDF)
- [ ] Filter tabs: All / Active / Past
- [ ] Empty state: 'No claims yet' with CTA to file a claim
- [ ] Data from /data/claims.json (pre-populated with 1 active + 2 past claims)
- [ ] Responsive: progress bar wraps on mobile, cards stack

## Blocked by

#005 (claim filing wizard)
