---
labels: [ready-for-agent]
---

# AI Withdrawal Eligibility Checker (3-Question Quiz)

## What to build

Build the AI-powered withdrawal eligibility checker — a 3-question quiz that replaces 13 complex EPFO rules. User selects a reason, confirms service years (auto-filled), and employment status. The system calculates eligibility and maximum amount using the rules engine, then displays a plain-language result.

End-to-end behavior: User taps 'Withdraw PF' from dashboard, answers 3 simple questions (Why? How long employed? Currently working?), and sees a clear result: 'You're eligible to withdraw up to ₹1,62,290 for medical emergency. 25% minimum balance remains.'

## Acceptance criteria

- [ ] 3-question quiz flow: Q1 reason (9 options with icons), Q2 service years (auto-filled from mock data), Q3 employment status
- [ ] Rules engine in /lib/withdrawal-rules.ts implementing EPFO 2026 rules
- [ ] Result card showing: eligible/not-eligible, max amount, plain explanation, 25% minimum balance note
- [ ] Amount calculation: medical = min(employeeShare, 6*salary), marriage = 50% employeeShare, etc.
- [ ] 'Explain in Hindi' button that shows the same result in Hindi (static translation for now)
- [ ] 'Start Withdrawal' button linking to claim filing wizard (issue #005)
- [ ] Progressive disclosure: each question appears after the previous is answered
- [ ] Animations: questions slide in, result card fades in
- [ ] Responsive: full-width on mobile, max-w-2xl on desktop

## Blocked by

#002 (dashboard with quick actions)
