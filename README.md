# MeraPF — Reimagined EPFO Member Portal

> **Your PF. Your Pension. Your Insurance. One App.**

MeraPF reimagines India's EPFO Member Portal — making Provident Fund, Pension, and EDLI Insurance simple, clear, and AI-guided for 70M+ Indian salaried workers.

**Live Demo:** https://merapf-hackathon.vercel.app
**Login:** UAN `100123456789` · OTP `1234`

Built for the **Build What Moves India** hackathon (OpenAI/Codex).

---

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

**Demo credentials are pre-filled on the login page.**

---

## Pages (10 total)

| Route | Page | Purpose |
|-------|------|---------|
| `/` | Login | Mock auth, language toggle, demo creds visible |
| `/dashboard` | Dashboard | Balance hero, EPF/EPS/EDLI cards, AI assistant bar, quick actions, tips |
| `/passbook` | Passbook | Donut chart (balance breakdown), bar chart (12-month contributions), transaction list |
| `/withdraw/check` | Withdrawal Checker | 3-question AI quiz replacing 13 complex EPFO rules → eligibility + amount |
| `/claim/file` | Claim Filing | 4-step wizard: type → KYC → amount → review & submit → success |
| `/claims` | Claims Tracker | 6-stage visual progress bar, AI status explanation, past claims |
| `/pension/calculator` | Pension Calculator | 3 interactive sliders, live EPS formula, AI advice |
| `/transfer` | PF Transfer | AI detects old inactive account, benefits list, one-page transfer form |
| `/insurance` | EDLI Insurance | ₹7L free life insurance awareness, nominee details, death claim guide |
| `/help` | AI Chatbot | OpenAI GPT-4o-mini powered Q&A in Hindi/English, quick questions |

**API Route:** `/api/ai/chat` — POST handler for AI chatbot (OpenAI GPT-4o-mini)

---

## Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui (Radix primitives)
- **Charts:** Recharts (donut, bar)
- **Animations:** Framer Motion
- **Icons:** lucide-react
- **Forms:** React Hook Form + Zod
- **AI:** OpenAI GPT-4o-mini via Next.js API routes
- **Mock Data:** JSON files in `/data/`
- **Deploy:** Vercel

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#FF6B35` (saffron-orange) | Buttons, active states, highlights |
| Secondary | `#1A237E` (deep navy) | Text, headers, employer share |
| Success | `#00C853` (green) | Verified, credited, EDLI |
| Warning | `#FFB300` (amber) | Pending, tips, alerts |
| Error | `#E53935` (red) | Rejected, errors |
| Background | `#FAFAFA` (warm white) | Page background |
| Card | `#FFFFFF` | Cards, header |
| Radius | `12px` | Cards, `8px` buttons, `full` pills |
| Font | Inter (EN) + Noto Sans Devanagari (HI) | 16px base |

**Mobile-first:** 375px primary, sticky bottom nav, 48px tap targets.
**Languages:** Hindi, English, Marathi (3-language pill toggle).

---

## Mock Data

All data is **mock** — no real government APIs, no real personal data.

| File | Contents |
|------|----------|
| `data/user.json` | User profile: UAN, name, KYC status, nominee, employer |
| `data/passbook.json` | 12 months contributions, balance breakdown, old accounts |
| `data/claims.json` | 1 active claim + 2 past claims with statuses |

**User:** Mayur Chavhan · UAN `100123456789` · PF Balance ₹3,24,580 · Service 3.2 years

---

## Project Structure

```
merapf-hackathon/
├── app/
│   ├── page.tsx                    # Login page
│   ├── layout.tsx                  # Root layout (fonts, providers)
│   ├── providers.tsx               # Auth + Language context
│   ├── globals.css                 # Theme CSS variables, animations
│   ├── dashboard/page.tsx          # Dashboard
│   ├── passbook/page.tsx           # Visual passbook
│   ├── withdraw/check/page.tsx     # AI eligibility checker
│   ├── claim/file/page.tsx         # 4-step claim wizard
│   ├── claims/page.tsx             # Claim status tracker
│   ├── pension/calculator/page.tsx # Pension calculator
│   ├── transfer/page.tsx           # PF transfer wizard
│   ├── insurance/page.tsx          # EDLI insurance page
│   ├── help/page.tsx               # AI chatbot
│   └── api/ai/chat/route.ts        # OpenAI API route
├── components/
│   ├── app-shell.tsx               # Shared layout (header + nav)
│   ├── language-toggle.tsx         # Language selector
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── translations.ts             # i18n strings (HI/EN/MR)
│   ├── withdrawal-rules.ts         # EPFO 2026 rules engine
│   └── utils.ts                    # cn() helper
├── data/                           # Mock JSON data
├── .scratch/                       # Issue tracking (8 vertical slices)
├── docs/
│   ├── agents/                     # Matt Pocock skill config
│   └── adr/                        # Architecture decisions
├── specs/openspec.md               # OpenSpec specification
├── PRD.md                          # Full PRD (89KB, 1729 lines)
├── CONTEXT.md                      # EPFO domain vocabulary
└── CLAUDE.md                       # AI agent project context
```

---

## EPFO Domain Knowledge

### Three Schemes

| Scheme | What | Employee | Employer |
|--------|------|----------|----------|
| **EPF** | Retirement savings | 12% of basic+DA | 3.67% of 12% |
| **EPS** | Monthly pension after age 58 | — | 8.33% of 12% (capped ₹1,250/mo) |
| **EDLI** | Free life insurance up to ₹7L | — | 0.50% of wages |

### Key Rules (2026)

- Interest rate: **8.25%** (FY 2025-26)
- Partial withdrawal: 12 months min service (reduced from 5-7 years)
- 25% minimum balance must remain after partial withdrawal
- Auto-settlement for claims ≤ ₹5 lakh (72 hours)
- 20-day statutory claim settlement mandate
- Pension formula: `Pensionable Salary × 0.00833 × Service Years` (max ₹15,000/mo)
- 10+ years service required for monthly pension

See `CONTEXT.md` and `PRD.md` for complete domain documentation.

---

## Spec-Driven Development

This project uses Matt Pocock's spec-driven workflow:

1. **PRD** → `PRD.md` (89KB comprehensive product requirements)
2. **OpenSpec** → `specs/openspec.md`
3. **Issues** → `.scratch/001-008` (8 vertical slice tracer bullets)
4. **Domain context** → `CONTEXT.md` + `docs/adr/`
5. **Agent config** → `CLAUDE.md` + `docs/agents/`

Each feature was built on its own git branch, verified, and squash-merged to main.

---

## Hackathon Submission

- **Hackathon:** Build What Moves India (OpenAI/Codex)
- **Deadline:** August 28, 2026, 8:00 PM IST
- **Live URL:** https://merapf-hackathon.vercel.app
- **Built with:** Claude Code (Pro) + OpenCode (Kimi K2.7) + spec-driven workflow

### Submission Requirements
- [x] Live public URL (Vercel)
- [x] Demo credentials visible on login page
- [ ] 2-minute video (1 min demo + 1 min explanation)
- [ ] 250-word project summary

---

## Important Notes

- **Mock data only** — not a real government product
- **No government logos** used
- **No real personal data** — fake UAN, Aadhaar, PAN, bank
- Clearly discloses mock data on login page

---

## License

MIT — built for hackathon use.