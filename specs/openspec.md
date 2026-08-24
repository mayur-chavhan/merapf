# MeraPF — OpenSpec

## Change: Build complete MeraPF prototype

### Problem

70M+ Indian salaried workers use the EPFO Member Portal to manage their Provident Fund, Pension, and EDLI Insurance. The current portal is fragmented across 5+ sub-portals, crashes during peak hours, uses cryptic form numbers, offers no guidance on complex withdrawal rules, and is not mobile-friendly. Most members don't know they have ₹7L free life insurance (EDLI) or how their pension is calculated.

### Solution

MeraPF is a complete reimagining of the EPFO Member Portal as a mobile-first, AI-powered, plain-language citizen portal. It consolidates 5 portals into 1, uses AI to explain every complex rule in simple Hindi/English, and guides users through every decision — from checking eligibility to filing claims to planning pension.

### Specs

#### Features (8 vertical slices)

1. **Project Skeleton & Login** — Next.js 14 setup, mock auth, i18n (HI/EN/MR), design system
2. **Dashboard** — Balance hero, 3-scheme breakdown (EPF/EPS/EDLI), quick actions, tips
3. **Visual Passbook** — Donut/bar charts (Recharts), transaction list, AI insights
4. **AI Withdrawal Checker** — 3-question quiz replaces 13 rules, rules engine, plain result
5. **Claim Filing Wizard** — 4-step guided flow, auto KYC, AI interest tip, mock claim ID
6. **Claim Status Tracker** — 6-stage visual progress, AI status explanation, past claims
7. **Pension Calculator & Transfer** — Interactive sliders, EPS formula, old account detection
8. **EDLI Insurance & AI Chatbot** — ₹7L awareness, nominee, death claim guide, OpenAI chat

#### Technical Specs

- **Framework:** Next.js 14 App Router + TypeScript strict
- **Styling:** Tailwind CSS + shadcn/ui (Radix primitives)
- **Charts:** Recharts (bar, donut, progress)
- **Animations:** Framer Motion (page transitions, step slides, success)
- **AI:** OpenAI GPT-4o-mini via /api/ai/* server routes
- **i18n:** React Context-based, 3 languages (Hindi, English, Marathi)
- **Mock Data:** JSON files in /data/ (user, passbook, claims, old-accounts)
- **Performance:** SSG where possible, < 3s load on 3G, Lighthouse 90+
- **Accessibility:** WCAG 2.1 AA, keyboard nav, ARIA labels, 200% zoom

#### Design Specs

- **Primary:** #FF6B35 (saffron-orange)
- **Secondary:** #1A237E (deep navy)
- **Background:** #FAFAFA (warm white)
- **Cards:** White, 12px rounded, subtle shadow
- **Fonts:** Inter (EN) + Noto Sans Devanagari (HI)
- **Mobile:** 375px primary, sticky bottom nav, 48px tap targets
- **No government logos, no real data, mock-only**

### Tasks

- [ ] 001: Project skeleton, login, i18n
- [ ] 002: Dashboard with balance and schemes
- [ ] 003: Visual passbook with charts
- [ ] 004: AI withdrawal eligibility checker
- [ ] 005: 4-step claim filing wizard
- [ ] 006: Claim status tracker
- [ ] 007: Pension calculator and transfer wizard
- [ ] 008: EDLI insurance page and AI chatbot
- [ ] Polish: UI animations, transitions, mobile testing
- [ ] Polish: Accessibility pass (WCAG AA)
- [ ] Polish: Performance optimization
- [ ] Deploy: Vercel deployment
- [ ] Submit: 2-min video + 250-word summary