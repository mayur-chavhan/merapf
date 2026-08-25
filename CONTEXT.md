# MeraPF Domain Context

## Domain: Indian Provident Fund (EPFO)

### Core Concepts

- **EPF (Employees' Provident Fund):** Retirement savings. Employee contributes 12% of basic+DA, employer contributes 12% (3.67% to EPF + 8.33% to EPS). Earns 8.25% interest (FY 2025-26).
- **EPS (Employees' Pension Scheme):** Monthly pension after age 58 with 10+ years service. Formula: Pensionable Salary × 0.00833 × Service Years. Capped at ₹15,000/month.
- **EDLI (Employees' Deposit Linked Insurance):** Free life insurance up to ₹7,00,000. Employer-funded (0.50% of wages). Most members don't know it exists.
- **UAN (Universal Account Number):** 12-digit unique ID linking all PF accounts across employers. Must be activated to use any EPFO service.
- **KYC:** Aadhaar + PAN + Bank account + Mobile must be verified (seeded) with UAN to file online claims.

### Key Forms (hidden from users in MeraPF UI)

- **Form 19:** Final PF settlement (full withdrawal after retirement/unemployment)
- **Form 10C:** Pension withdrawal (service < 10 years) or scheme certificate (10+ years)
- **Form 31:** Partial withdrawal / advance (medical, marriage, education, housing)
- **Form 10D:** Monthly pension claim (after retirement, 10+ years service)
- **Form 13:** PF transfer between employers
- **Form 20:** Death claim (EPF settlement by nominee)
- **Form 5IF:** EDLI claim by nominee

### Withdrawal Rules (2026 Updates — EPF Scheme 2026)

- 13 provisions merged into 3 categories: Essential Needs, Housing, Special Circumstances
- 100% withdrawal of eligible balance (employee + employer share)
- 25% minimum balance must remain after partial withdrawal
- 12-month minimum service for partial withdrawals (reduced from 5-7 years)
- Education: up to 10 times, Marriage: up to 5 times
- 75% after 1 month unemployment, 100% after 12 months
- Auto-settlement for claims ≤ ₹5 lakh (target: 72 hours)
- 20-day statutory claim settlement mandate
- 12% interest penalty for EPFO delays

### User Personas

1. **Rajesh (32, Pune):** Mid-level worker, changed jobs, confused about PF transfer and withdrawal. Hindi primary.
2. **Priya (24, Bangalore):** First job, wants to understand PF basics. English comfortable.
3. **Sunita (58, Patna):** Pensioner's widow, needs death claim guidance. Hindi only, low digital literacy.

### Design Philosophy

- "Government-grade trust with fintech clarity" — UX4G's institutional rigor
  (accessibility, form patterns, official credibility) executed with
  Cred/PhonePe-level visual polish, not NIC-era government web design.
  (Superseded 2026-08-25 the earlier "fintech warmth, not government cold"
  framing — see ADR-002.)
- Shell (header/nav/breadcrumbs/footer) reads institutional/UX4G; interior
  app experience (dashboard cards, AI assistant, balance hero) stays warm
  and fintech-native.
- Every jargon term explained in plain language
- AI guides every major decision
- Mobile-first, Hindi-first, low-bandwidth-optimized