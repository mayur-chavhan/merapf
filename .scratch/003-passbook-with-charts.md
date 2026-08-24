---
labels: [ready-for-agent]
---

# Visual Passbook: Charts, Transaction List & AI Insights

## What to build

Build the passbook page with visual balance breakdown (donut/bar chart), 12-month contribution chart, transaction list with color-coded entries, and an AI insight card.

End-to-end behavior: User taps 'Passbook' from dashboard or bottom nav, sees a visual donut chart of EPF vs EPS vs Employer share, a 12-month bar chart of contributions, a clean transaction list, and an AI-generated insight about their contribution pattern.

## Acceptance criteria

- [ ] Balance breakdown card with visual bar/donut chart (Recharts)
- [ ] Employee Share (₹1,62,290, 50%), Employer (₹1,26,710, 39%), EPS (₹35,580, 11%)
- [ ] 12-month contribution bar chart with month labels
- [ ] Transaction list: month, employee amount, employer amount, EPS, status checkmark
- [ ] AI Insight card (static text for now — will be AI-powered in later issue)
- [ ] Download button (mock PDF/CSV download)
- [ ] Interest earned display: ₹24,180 @ 8.25%
- [ ] Responsive: charts resize for mobile, transaction list scrollable
- [ ] Data from /data/passbook.json with 36 months of mock contributions

## Blocked by

#001 (project skeleton)
