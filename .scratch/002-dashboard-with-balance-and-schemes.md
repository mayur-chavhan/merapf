---
labels: [ready-for-agent]
---

# Dashboard: Balance Display, 3-Scheme Breakdown & EDLI Card

## What to build

Build the complete dashboard with PF balance hero card, three-scheme breakdown (EPF/EPS/EDLI), EDLI insurance awareness card, quick actions grid, active claims preview, and 'Did you know?' educational tip card.

End-to-end behavior: After login, user sees their total PF balance (₹3,24,580) as a hero number, three cards showing EPF/EPS/EDLI breakdown, a prominent ₹7L EDLI insurance card, quick action buttons, and a rotating educational tip.

## Acceptance criteria

- [ ] Hero balance card showing ₹3,24,580 with monthly increase indicator
- [ ] Three scheme cards: EPF (₹2,89,000), EPS (₹35,580), EDLI (₹7,00,000)
- [ ] EDLI card prominent with 'Free Life Insurance — No premium' text
- [ ] Quick actions grid: Passbook, Withdraw, Transfer, Claims, Insurance, Help
- [ ] Active claims preview card (if any claim is pending)
- [ ] 'Did you know?' rotating tip card about EDLI/pension/transfer
- [ ] All data from mock JSON files in /data/user.json and /data/passbook.json
- [ ] Cards have subtle shadows, 12px rounded corners, warm color scheme
- [ ] Responsive: cards stack vertically on mobile, grid on desktop
- [ ] Greeting in user's selected language (Namaste/Hello/नमस्कार)

## Blocked by

#001 (project skeleton)
