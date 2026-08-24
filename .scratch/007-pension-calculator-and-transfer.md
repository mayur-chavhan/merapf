---
labels: [ready-for-agent]
---

# Pension Calculator with Sliders & PF Transfer Wizard

## What to build

Build two features: (1) Interactive pension calculator with 3 sliders (service years, years to retirement, expected salary) that calculates monthly pension using the EPS formula, and (2) PF transfer wizard that detects old inactive accounts and guides transfer.

End-to-end behavior: User taps 'Pension Calculator' and adjusts sliders to see their estimated monthly pension change in real-time, with AI advice on qualifying. User taps 'Transfer PF' and sees AI-detected old account (₹1,20,000 at TechMahindra), benefits of transferring, and a one-page transfer form.

## Acceptance criteria

- [ ] Pension Calculator page with 3 interactive sliders (service years, years to retirement, salary)
- [ ] Live calculation using EPS formula: Pensionable Salary × 0.00833 × Service Years, capped at ₹15,000
- [ ] Formula displayed transparently with actual numbers
- [ ] AI insight card: tips based on current service (need 10 years, defer to 60 for +4%, etc.)
- [ ] Eligibility check: 'You need X more years to qualify for monthly pension'
- [ ] Download projection button (mock PDF)
- [ ] Transfer Wizard: AI-detected old account card (TechMahindra, ₹1.2L, inactive 3+ years)
- [ ] Transfer benefits list: pension service years, EDLI continuity, TDS avoidance
- [ ] One-page transfer form: from/to auto-filled, submit → success with ETA 15-20 days
- [ ] Impact summary: 'After transfer: ₹4.4L total, 7 years service'
- [ ] Responsive: sliders full-width on mobile

## Blocked by

#002 (dashboard)
