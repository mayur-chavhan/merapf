# 📋 Product Requirements Document (PRD)
# MeraPF — Reimagining EPFO for Every Indian Worker

> **Hackathon:** Build What Moves India (OpenAI/Codex)
> **Deadline:** August 28, 2026, 8:00 PM IST
> **Team:** Mayur Chavhan
> **Status:** Draft v1.0
> **Last Updated:** August 24, 2026

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Current EPFO Portal Analysis](#3-current-epfo-portal-analysis)
4. [Target Users & Personas](#4-target-users--personas)
5. [Product Vision & Goals](#5-product-vision--goals)
6. [Key Differentiators (AI-Powered)](#6-key-differentiators-ai-powered)
7. [Feature Specification](#7-feature-specification)
8. [Page-by-Page Breakdown](#8-page-by-page-breakdown)
9. [User Flows](#9-user-flows)
10. [UI/UX Strategy](#10-uiux-strategy)
11. [Technical Architecture](#11-technical-architecture)
12. [Mock Data Strategy](#12-mock-data-strategy)
13. [AI Integration Plan](#13-ai-integration-plan)
14. [Build Schedule (4 Days)](#14-build-schedule-4-days)
15. [Submission Checklist](#15-submission-checklist)
16. [What's Mocked vs Real](#16-whats-mocked-vs-real)
17. [Scalability Vision](#17-scalability-vision)
18. [Success Metrics](#18-success-metrics)

---

## 1. Executive Summary

**MeraPF** is a complete reimagining of the EPFO Member Portal — the digital gateway to Provident Fund, Pension, and Insurance benefits for **70 million+ Indian salaried workers**.

The current EPFO portal is notoriously broken: it crashes during peak hours, splits services across three confusing sub-portals, buries critical information behind jargon-heavy forms, and offers zero guidance on complex withdrawal rules. Most members don't even know they have **₹7 lakh free life insurance** (EDLI) or how their pension is calculated.

MeraPF fixes this with a **mobile-first, AI-powered, plain-language** citizen portal that:

- **Explains everything in simple Hindi/English** — no jargon, no form numbers
- **Uses AI to guide every decision** — "Can I withdraw?", "How much pension will I get?", "Which form do I need?"
- **Consolidates three portals into one** — passbook, claims, transfer, KYC, grievances all in one place
- **Shows the complete citizen journey** — from login to claim submission to tracking to settlement
- **Works on slow connections and low-end phones** — under 3-second load time, offline-capable

**Built with:** Next.js + Tailwind CSS + OpenAI API (for AI explanations) + mock JSON data
**Deployed on:** Vercel (live public URL for hackathon submission)

---

## 2. Problem Statement

### The Real Problem

Every month, **70 million salaried Indians** interact with the EPFO portal to check their PF balance, file claims, update KYC, or transfer accounts. The experience is universally described as:

> *"Slow, glitchy, confusing, and stuck in another era."* — India Today, August 2026

> *"Repeated crashes and extremely slow response have become a serious problem."* — MP D.M. KathirAnand to Parliament

### Specific Pain Points (Documented)

| # | Pain Point | Source | Impact |
|---|-----------|--------|--------|
| 1 | **Portal crashes during peak hours** (1st-15th of every month when employers remit contributions) | MP letter, Facebook complaints | Employers can't file returns, workers' contributions delayed |
| 2 | **EPFO 3.0 migration caused multi-day outages** (June 26 – July 3, 2026) | finright.in, Reddit r/epfoindia | Members couldn't access their own money for a week |
| 3 | **Three separate portals** — member portal, passbook portal, employer portal — most people land on the wrong one | epfoportal.com | Users waste 10-15 minutes just finding the right login page |
| 4 | **UAN activation is confusing** — many don't know if their UAN is active or how to activate it | kustodian.life, Reddit | Can't file claims, can't view passbook, can't do anything |
| 5 | **Claim filing is complex** — Form 19, 10C, 31, 10D, 20, 5(IF) — no one knows which form they need | taxbuddy.com, paisabazaar.com | Wrong form → rejection → resubmission → weeks of delay |
| 6 | **Claim status tracking is opaque** — "Submitted at Portal" for weeks with no explanation | Reddit r/epfoindia | Anxiety, repeated support calls, no clarity |
| 7 | **No plain-language explanations** — "Para 68B", "Form 10C", "EPS vs EPF" mean nothing to most people | User surveys, India Today | Members make wrong decisions about their own retirement money |
| 8 | **No pension calculator** — members can't estimate their future pension | EPFO has no built-in calculator | People don't plan for retirement because they can't see the number |
| 9 | **EDLI insurance unknown** — ₹7 lakh free life insurance, but most members don't know it exists | Economic Times coverage | Families don't claim after a member's death |
| 10 | **Poor mobile experience** — 45.5% report inadequate mobile compatibility | IJSRET accessibility study | Excludes rural and mobile-only users |
| 11 | **Session timeouts** during critical actions | India Today testing | Form data lost, claim filing restarts from scratch |
| 12 | **Claim rejections without clear reasons** — repeated rejections despite documents | Facebook complaints, Reddit | Members give up and use agents, paying ₹500-2000 |

### Why This Matters for the Hackathon

The hackathon brief asks for:
- ✅ **One real problem** — EPFO portal UX is extensively documented as broken
- ✅ **Complete citizen journey** — Login → Dashboard → Claim → Track → Settled
- ✅ **Easier to understand** — AI explains everything in plain language
- ✅ **Designed for real Indian users** — Mobile-first, multilingual, low-bandwidth
- ✅ **Mock data** — Fake UAN, fake passbook, fake claims, no real government systems

---

## 3. Current EPFO Portal Analysis

### Current Architecture (The Problem)

```
EPFO Current State (Fragmented)
├── epfo.gov.in (Marketing/information site)
├── unifiedportal-mem.epfindia.gov.in (Member portal — login, KYC, claims)
│   ├── Member e-SEWA
│   ├── UAN activation
│   └── Online Services (claims, transfer, KYC)
├── passbook.epfindia.gov.in (Separate passbook portal — different login!)
├── epfigms.gov.in (Grievance portal — yet another login)
├── employerportal.epfindia.gov.in (Employer portal)
└── UMANG app (mobile wrapper around web services)
```

**Total: 5+ portals, 3+ login systems, no unified experience.**

### Current Member Portal UI Problems

| Area | Current State | User Impact |
|------|--------------|-------------|
| **Homepage** | Government notice banners, scrolling marquee, Screen Reader Access A-AA+ toggle, multiple alert popups | Overwhelming, unclear where to click first |
| **Login** | UAN + password + captcha, often times out | Can't log in when needed most |
| **Dashboard** | Dense table view, no visual hierarchy, government color scheme (blue/white) | Hard to find what you need |
| **Passbook** | Separate portal, separate login, table-only view | Two logins to see your own money |
| **Claims** | Dropdown of form numbers (19, 10C, 31) with no explanation | Members pick wrong form, get rejected |
| **Claim Status** | Single-line status: "Submitted at Portal" | No ETA, no next steps, no explanation |
| **KYC** | Separate page, no visual confirmation of what's verified | Members don't know if they're ready to file claims |
| **Transfer** | Form 13, buried in Online Services menu | People leave old PF accounts untransferred, lose pension service years |
| **Grievance** | Completely separate portal (EPFiGMS) | Members don't know where to complain |
| **Mobile** | Not mobile-responsive, text too small | Unusable on phones (primary device for most Indians) |
| **Language** | English only, some Hindi labels | Excludes non-English speakers |

### Current Color & Design Language
- **Colors:** Government blue (#000080), white, grey — institutional, cold
- **Typography:** Default system fonts, small sizes, poor contrast
- **Layout:** Table-heavy, no cards, no whitespace, no visual hierarchy
- **Icons:** Minimal, generic government icons
- **Feedback:** Cryptic error messages, no success animations, no progress indicators

---

## 4. Target Users & Personas

### Primary Persona: "Rajesh" — The Confused Salaried Worker

```
Name: Rajesh Kumar
Age: 32
Location: Pune, Maharashtra
Job: Mid-level IT support engineer
Salary: ₹45,000/month
PF Balance: ₹3.2 lakh across 2 employers
Phone: Mid-range Android (Redmi Note 12)
Internet: Jio 4G, sometimes slow
Languages: Hindi (primary), English (readable, not comfortable)
Digital Literacy: Medium — uses WhatsApp, Paytm, YouTube daily
```

**Rajesh's Pain Points:**
- Changed jobs 2 years ago, never transferred old PF — doesn't know how
- Wants to withdraw some PF for sister's wedding but doesn't know if he's eligible
- Doesn't know he has ₹7 lakh EDLI life insurance
- Tried logging into EPFO portal last month — "site was down for days"
- When it worked, couldn't figure out which form to use
- Called a CA friend who charged ₹500 to help file the claim

### Secondary Persona: "Priya" — The New Joiner

```
Name: Priya Sharma
Age: 24
Location: Bangalore
Job: First job, software developer
Salary: ₹8 LPA
PF Balance: ₹18,000 (just started)
Phone: iPhone 14
Languages: English (comfortable), Hindi (basic)
Digital Literacy: High
```

**Priya's Pain Points:**
- Got UAN from employer but doesn't know what to do with it
- Wants to understand how PF works — "What's the difference between EPF, EPS, EDLI?"
- Wants to see her passbook but the link sends her to a different portal
- Interested in retirement planning but no tools to visualize future corpus

### Tertiary Persona: "Sunita" — The Pensioner's Widow

```
Name: Sunita Devi
Age: 58
Location: Patna, Bihar
Husband: Recently deceased, was EPFO member for 22 years
Phone: Basic Android (JioPhone Next)
Languages: Hindi only
Digital Literacy: Low — uses WhatsApp with help from son
```

**Sunita's Pain Points:**
- Doesn't know she can claim EDLI (₹7 lakh), EPF balance, and pension
- Can't navigate English-only portal
- Needs someone to explain in Hindi what documents she needs
- Needs step-by-step guidance for death claims (Form 20, 10D, 5IF)

---

## 5. Product Vision & Goals

### Vision Statement

> **MeraPF makes every Indian worker an expert on their own provident fund — without needing an accountant, an agent, or a computer science degree.**

### Product Goals

| Goal | Metric | Target |
|------|--------|--------|
| **Unified experience** | Portals consolidated | 5 → 1 |
| **Plain language** | Every jargon term explained | 100% |
| **AI guidance** | Every major decision has AI assistance | All 8 key flows |
| **Mobile-first** | Lighthouse mobile score | 90+ |
| **Fast** | Page load time (3G) | < 3 seconds |
| **Multilingual** | Languages supported | Hindi + English + Marathi |
| **Accessibility** | WCAG 2.1 Level AA | Compliant |
| **Complete journey** | Login to claim filed | < 5 minutes (vs 30+ today) |

### Non-Goals (What We're NOT Building)

- ❌ Employer portal (out of scope for citizen journey)
- ❌ Real government API integration (mock data only)
- ❌ Real payment processing (mock settlement)
- ❌ Admin panel (hackathon reviews citizen experience)
- ❌ Mobile app (web prototype only — reviewers won't download apps)

---

## 6. Key Differentiators (AI-Powered)

### What Makes MeraPF Different from the Current Portal

| Feature | Current EPFO Portal | MeraPF |
|---------|-------------------|--------|
| **Which form do I need?** | Dropdown: "Form 19 / Form 10C / Form 31" — no explanation | AI asks "Why do you need money?" → recommends the right form with explanation |
| **Can I withdraw?** | Member must read 13 complex rules and figure out eligibility | AI eligibility checker: answer 3 questions → instant yes/no with reason |
| **How much can I withdraw?** | Member must calculate based on salary multiples and service years | AI calculates based on mock passbook data → shows exact ₹ amount |
| **What's my pension?** | No calculator exists | AI pension projector with sliders — "What if I work 5 more years?" |
| **Claim status meaning** | "Submitted at Portal" | AI explains: "Your claim was received on Aug 15. Expected settlement by Aug 27. No action needed from you." |
| **EDLI awareness** | Buried in FAQ page, most don't know | Prominent card on dashboard: "You have ₹7,00,000 life insurance — free" |
| **Transfer guidance** | "File Form 13" | AI: "You have ₹1.2 lakh in an old account. Transerring it adds 4 years to your pension service. Here's how →" |
| **Language** | English only | Hindi, English, Marathi with one tap |

---

## 7. Feature Specification

### Feature Priority Matrix

| Priority | Feature | Effort | Impact |
|----------|---------|--------|--------|
| P0 — Must Have | Mock login (UAN + OTP) | Low | Critical |
| P0 — Must Have | Unified dashboard (balance, KYC status, EDLI, quick actions) | Medium | Critical |
| P0 — Must Have | AI withdrawal eligibility checker | Medium | Critical |
| P0 — Must Have | AI-guided claim filing (Form 19/10C/31 in plain language) | High | Critical |
| P0 — Must Have | Visual passbook (timeline + charts) | Medium | High |
| P0 — Must Have | Claim status tracker with AI explanations | Medium | High |
| P0 — Must Have | AI pension calculator with interactive sliders | Medium | High |
| P1 — Should Have | PF transfer wizard (Form 13 simplified) | Medium | High |
| P1 — Should Have | KYC status card with visual indicators | Low | Medium |
| P1 — Should Have | EDLI insurance awareness + nominee checker | Low | High |
| P1 — Should Have | Hindi/English/Marathi language toggle | Medium | High |
| P1 — Should Have | Help & FAQ with AI chatbot | Medium | Medium |
| P2 — Nice to Have | Grievance filing (simplified EPFiGMS) | Low | Medium |
| P2 — Nice to Have | Retirement corpus projector | Low | Medium |
| P2 — Nice to Have | PF transfer history visual | Low | Low |
| P2 — Nice to Have | Notification/preferences settings | Low | Low |

---

## 8. Page-by-Page Breakdown

### Total Pages: 10 (+ 3 modals/overlays)

---

### Page 1: Landing / Login Page
**Route:** `/` or `/login`
**Purpose:** First impression, frictionless login, set the tone

**Layout:**
```
┌─────────────────────────────────────┐
│         MeraPF Logo (warm,           │
│         friendly, NOT government)    │
│                                      │
│    "Your PF. Your Pension.           │
│     Your Insurance. One App."       │
│                                      │
│  ┌─────────────────────────────┐    │
│  │  UAN Number                  │    │
│  │  [________________]          │    │
│  │                              │    │
│  │  Password                    │    │
│  │  [________________]          │    │
│  │                              │    │
│  │  [  Login with OTP  ]        │    │
│  │                              │    │
│  │  Don't know your UAN?        │    │
│  │  Find it in 30 seconds →    │    │
│  │                              │    │
│  │  New to PF? Learn how it     │    │
│  │  works in 60 seconds →      │    │
│  └─────────────────────────────┘    │
│                                      │
│  🔒 Mock data. Not real EPFO.       │
│  Demo UAN: 100123456789              │
│  Demo OTP: 1234                      │
│                                      │
│  [हिंदी] [English] [मराठी]          │
└─────────────────────────────────────┘
```

**Key Elements:**
- **No captcha** (mock — eliminates the #1 login friction)
- **Pre-filled demo credentials** visible (judges can log in instantly)
- **Language toggle** prominent from first screen
- **"Don't know your UAN?"** link — addresses the most common pre-login problem
- **"New to PF?"** onboarding link for first-time users
- **Trust signals:** "Mock data" disclosure, no government logos
- **Visual style:** Warm gradient (saffron-to-blue subtle), rounded corners, modern fintech aesthetic (think Cred/PhonePe/Groww, not NIC)

**Mobile Behavior:**
- Full-width form, large tap targets (48px min)
- OTP auto-fill field with 4-digit box UI
- Biometric icon (decorative — shows modern intent)

**AI Element:** None on this page (keep it clean and fast)

---

### Page 2: Dashboard (Home)
**Route:** `/dashboard`
**Purpose:** Single-screen overview of everything — the "command center"

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  👋 Namaste, Rajesh          [🔔] [हिंदी/EN] [⚙️]  │
│  UAN: 100123456789  |  KYC: ✅ Verified             │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Total PF Balance                           │   │
│  │  ₹ 3,24,580                                 │   │
│  │  ↗ +₹4,210 this month                       │   │
│  │  [View Passbook →]                          │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────┐ ┌──────────────┐ ┌─────────────┐  │
│  │ EPF          │ │ EPS Pension  │ │ EDLI Cover  │  │
│  │ ₹2,89,000    │ │ ₹35,580     │ │ ₹7,00,000   │  │
│  │ Retirement   │ │ After age 58  │ │ Free Life   │  │
│  │ Savings      │ │ ₹680/mo est. │ │ Insurance   │  │
│  │              │ │ [Calculate →]│ │ [Know more→]│  │
│  └──────────────┘ └──────────────┘ └─────────────┘  │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  🤖 AI Assistant                             │   │
│  │  "What would you like to do today?"         │   │
│  │  [Withdraw PF] [Transfer PF] [Check Claim]  │   │
│  │  [Update KYC] [File Grievance]              │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Quick Actions                              │   │
│  │  📊 Passbook  🏠 Withdraw  🔄 Transfer      │   │
│  │  📋 Claims   🛡️ Insurance  ❓ Help          │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Active Claims                              │   │
│  │  ⏳ PF Advance (Medical) — Aug 15           │   │
│  │     Expected settlement: Aug 27             │   │
│  │     [Track →]                               │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  💡 Did you know?                           │   │
│  │  You have ₹7 lakh life insurance through    │   │
│  │  EDLI — at no cost to you. Check your       │   │
│  │  nominee details →                         │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **Greeting in user's language** ("Namaste" for Hindi, "Hello" for English)
- **Total balance** as hero number (like a banking app — instant clarity)
- **Three-scheme breakdown** (EPF / EPS / EDLI) — most members don't know these exist
- **EDLI card** prominently displayed — ₹7 lakh free insurance most people don't know about
- **AI Assistant bar** — primary action entry point, natural language
- **Quick actions grid** — one-tap access to all services
- **Active claims** — if any claim is pending, show it here with ETA
- **"Did you know?" card** — rotates educational tips (EDLI, pension formula, transfer benefits)

**AI Element:**
- AI Assistant bar suggests actions based on user state:
  - No transfer done + has old account → "You have ₹1.2L in an old account. Transfer it →"
  - Eligible for withdrawal → "You can withdraw up to ₹1.5L for medical needs →"
  - Pension service < 10 years → "Work 3 more years to qualify for monthly pension →"

**Mobile Behavior:**
- Stack cards vertically, balance card full-width
- Three-scheme cards become horizontal scroll
- Quick actions become 2x3 grid
- Sticky bottom nav bar (Dashboard / Passbook / Claims / Help)

---

### Page 3: Passbook / Transaction History
**Route:** `/passbook`
**Purpose:** Visual, understandable view of contributions — not a government table

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  ← Back              EPF Passbook         [Download] │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Balance Breakdown                           │   │
│  │                                              │   │
│  │  Employee Share    ₹1,62,290  (50%)         │   │
│  │  ████████████████░░░░░░░░░░░                │   │
│  │  Employer Share    ₹1,26,710  (39%)         │   │
│  │  ████████████░░░░░░░░░░░░░░░                │   │
│  │  Pension (EPS)     ₹  35,580  (11%)         │   │
│  │  ████░░░░░░░░░░░░░░░░░░░░░░                │   │
│  │                                              │   │
│  │  Total: ₹3,24,580                            │   │
│  │  Interest earned (FY25): ₹24,180 @ 8.25%    │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Contribution Timeline (Chart)              │   │
│  │  📈 Bar chart: monthly contributions        │   │
│  │  Last 12 months                             │   │
│  │  [View as list] [View as chart]             │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Recent Transactions                        │   │
│  │                                              │   │
│  │  Aug 2026  +₹5,040  Employee  ✓             │   │
│  │  Aug 2026  +₹1,250  EPS      ✓              │   │
│  │  Aug 2026  +₹1,550  Employer ✓              │   │
│  │  Jul 2026  +₹5,040  Employee  ✓             │   │
│  │  ...                                         │   │
│  │  [Load more]                                 │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  🤖 AI Insight                              │   │
│  │  "Your employer has been consistent with     │   │
│  │  contributions for 36 months. Your corpus    │   │
│  │  is growing at ~₹60K/year. At this rate,    │   │
│  │  you'll have ₹12L by age 45."               │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **Visual balance breakdown** — colored bar showing EPF vs EPS vs Employer split
- **Contribution chart** — 12-month bar chart (not a table)
- **Transaction list** — clean, color-coded, with checkmarks
- **AI Insight** — personalized observation about contribution pattern
- **Download** — mock PDF/CSV download

**AI Element:**
- AI analyzes mock passbook data and generates insights:
  - Growth rate projection
  - Gap detection ("No contribution in March 2025 — did you change jobs?")
  - Comparison ("Your EPF grows ~₹5K/month. That's like a recurring deposit at 8.25% tax-free.")

---

### Page 4: AI Withdrawal Eligibility Checker
**Route:** `/withdraw/check`
**Purpose:** Replace 13 complex rules with a 3-question AI quiz

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  ← Back        🤖 Withdrawal Checker                 │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Let's find out what you can withdraw.               │
│  Answer 3 quick questions:                           │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Q1: Why do you need the money?              │   │
│  │  (Tap one)                                   │   │
│  │                                              │   │
│  │  🏥 Medical emergency                        │   │
│  │  💍 Marriage (self/child/sibling)            │   │
│  │  📚 Education                                │   │
│  │  🏠 House purchase/construction               │   │
│  │  🏠 Home loan repayment                      │   │
│  │  🔧 House renovation                         │   │
│  │  💼 Lost my job                              │   │
│  │  🏦 Full withdrawal (retired/unemployed)     │   │
│  │  ❓ Special circumstance                     │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Q2: How long have you been in EPFO?         │   │
│  │  (Auto-filled from passbook: 3 years, 2 mo) │   │
│  │  ✅ Confirmed                                │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Q3: Are you currently employed?            │   │
│  │  ○ Yes, I'm working                         │   │
│  │  ○ No, I left my job                        │   │
│  │    When? [__ months ago]                    │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  [Check My Eligibility →]                           │
│                                                      │
│  ┌──── RESULT (appears after submit) ──────────┐   │
│  │                                              │   │
│  │  ✅ You're eligible to withdraw!            │   │
│  │                                              │   │
│  │  For: Medical emergency                     │   │
│  │  Amount: Up to ₹1,62,290                    │   │
│  │  (Your employee share + interest,           │   │
│  │   or 6 months salary, whichever is less)     │   │
│  │                                              │   │
│  │  This is a non-refundable advance —         │   │
│  │  you don't need to repay it.                │   │
│  │                                              │   │
│  │  ⚠️ Minimum 25% of balance must remain.     │   │
│  │  You'll still have ₹2,43,435 after           │   │
│  │  withdrawal.                                │   │
│  │                                              │   │
│  │  [Start Withdrawal →]                       │   │
│  │  [Explain in Hindi →]                       │   │
│  │  [Talk to AI Assistant →]                   │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **3 questions instead of 13 rules** — radically simplified
- **Auto-filled from mock data** — Q2 answered from passbook
- **Plain-language result** — amount, reason, what it means
- **AI explanation** — every number is explained ("6 months salary = ₹45,000 × 6 = ₹2,70,000, but your employee share is only ₹1,62,290, so you get the lower amount")
- **"Explain in Hindi"** — one-tap translation of result

**AI Element:**
- AI processes the 3 answers against EPFO rules (encoded as logic in mock backend)
- Generates plain-language explanation of:
  - Why eligible or not
  - Exact amount calculation
  - What form to use (but form name hidden — user doesn't need to know)
  - Tax implications ("No TDS if you've completed 5 years of service")
  - What happens after withdrawal ("25% remains, continues earning 8.25%")

---

### Page 5: Claim Filing (Guided Wizard)
**Route:** `/claim/file`
**Purpose:** File a claim in 4 simple steps — no form numbers, no jargon

**Layout (4-step wizard):**

```
┌─────────────────────────────────────────────────────┐
│  ← Back     File a Claim     Step 2 of 4    ●●○○  │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Step 1: What type of claim?  ✓ (selected: Advance)│
│  Step 2: Verify your details                         │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Bank Account                                │   │
│  │  XXXX-XXXX-1234 (HDFC Bank)                  │   │
│  │  [Change →]                                 │   │
│  │                                              │   │
│  │  Aadhaar                                    │   │
│  │  XXXX-XXXX-7890 ✓ Linked                    │   │
│  │                                              │   │
│  │  PAN                                        │   │
│  │  ABCDE1234F ✓ Linked                        │   │
│  │                                              │   │
│  │  🤖 All KYC verified. You're good to go!     │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  Step 3: Amount & Purpose                            │
│  ┌──────────────────────────────────────────────┐   │
│  │  Withdrawal amount                           │   │
│  │  ₹ [___________]  (Max: ₹1,62,290)          │   │
│  │  ████████░░░░░░░░░ (slider)                │   │
│  │                                              │   │
│  │  Purpose (auto-detected from checker):       │   │
│  │  Medical emergency                           │   │
│  │                                              │   │
│  │  🤖 AI Tip: "Withdrawing ₹1,62,290 will      │   │
│  │  reduce your annual interest by ₹13,400.    │   │
│  │  Consider a smaller amount if possible."     │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  Step 4: Review & Submit                             │
│  ┌──────────────────────────────────────────────┐   │
│  │  Summary                                     │   │
│  │  Type: PF Advance (Medical)                  │   │
│  │  Amount: ₹1,62,290                          │   │
│  │  Bank: HDFC ****1234                         │   │
│  │  Settlement ETA: 3-5 business days           │   │
│  │  (Auto-settlement for claims < ₹5 lakh)      │   │
│  │                                              │   │
│  │  [✓] I declare this is for medical          │   │
│  │      treatment of myself/family              │   │
│  │                                              │   │
│  │  [Submit Claim →]                           │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──── SUCCESS ────────────────────────────────┐   │
│  │  ✅ Claim Submitted Successfully!           │   │
│  │                                              │   │
│  │  Claim ID: CLM-2026-08-0042                 │   │
│  │  Expected settlement: August 29, 2026       │   │
│  │                                              │   │
│  │  We'll notify you when:                     │   │
│  │  → Claim is processed                       │   │
│  │  → Money is credited to your bank           │   │
│  │                                              │   │
│  │  [Track This Claim →]                       │   │
│  │  [Back to Dashboard →]                      │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **4-step wizard** (not a 15-field form) — progressive disclosure
- **Form numbers hidden** — user never sees "Form 31" — they see "PF Advance"
- **KYC pre-verified** — no upload steps if KYC is complete (mock data assumes verified)
- **AI tip on withdrawal amount** — shows interest impact of withdrawing
- **Auto-settlement indicator** — "₹5L auto-settlement" builds confidence
- **Success screen** — clear claim ID, ETA, next steps

**AI Element:**
- AI generates the "interest impact" warning dynamically
- AI suggests optimal withdrawal amount ("Consider ₹1L instead — saves ₹5K/year in interest")
- After submission, AI generates a plain-language confirmation that can be read aloud

---

### Page 6: Claim Status Tracker
**Route:** `/claims`
**Purpose:** Replace "Submitted at Portal" with clear, actionable status

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  ← Back     My Claims         [All] [Active] [Past] │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Active Claim                                │   │
│  │                                              │   │
│  │  CLM-2026-08-0042                           │   │
│  │  PF Advance — Medical                        │   │
│  │  Amount: ₹1,62,290                          │   │
│  │  Filed: August 24, 2026                     │   │
│  │                                              │   │
│  │  ──●───●───●───○────○────○──               │   │
│  │  Filed  Received  Processing  Settled       │   │
│  │  Aug24  Aug25   In Progress   ~Aug29        │   │
│  │                                              │   │
│  │  🤖 AI Update:                               │   │
│  │  "Your claim is being processed. Since      │   │
│  │  it's under ₹5 lakh, it qualifies for       │   │
│  │  auto-settlement. Expected in account by     │   │
│  │  August 29. No action needed from you."     │   │
│  │                                              │   │
│  │  [View Details] [Download Receipt]          │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Past Claims                                 │   │
│  │                                              │   │
│  │  ✅ CLM-2026-05-0118                         │   │
│  │     PF Advance — Education | ₹50,000         │   │
│  │     Settled May 20, 2026 (4 days)            │   │
│  │                                              │   │
│  │  ✅ CLM-2025-11-0093                         │   │
│  │     Transfer | ₹1,20,000                     │   │
│  │     Settled Nov 15, 2025 (8 days)            │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **Visual progress bar** — 6 stages with dates (Filed → Received → Processing → Approved → Disbursing → Settled)
- **AI status explanation** — plain language for every stage
- **ETA** — calculated from claim type and amount (auto vs manual settlement)
- **Past claims** — history with settlement time ("4 days", "8 days")
- **Download receipt** — mock PDF

**AI Element:**
- AI interprets the status code into plain language:
  - "Submitted at Portal" → "Your claim was received on Aug 15. Expected settlement by Aug 27."
  - "Under Process" → "An EPFO officer is reviewing your claim. Expected in 5-7 days."
  - "Rejected" → "Your claim was rejected. Most common reason: bank details mismatch. Here's how to fix →"

---

### Page 7: Pension Calculator
**Route:** `/pension/calculator`
**Purpose:** Show members their future pension — the current portal has no calculator

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  ← Back      🤖 Pension Calculator                   │
├─────────────────────────────────────────────────────┤
│                                                      │
│  See how much monthly pension you'll get at          │
│  retirement. Adjust the sliders to explore.          │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Your Current Service                        │   │
│  │  3 years, 2 months                           │   │
│  │  ━━━━━━━━░░░░░░░░░░░░░░ (slider)           │   │
│  │                                              │   │
│  │  Years until retirement (age 58)             │   │
│  │  26 years                                    │   │
│  │  ━━━━━━━━━━━━━━━━░░░░░░░ (slider)          │   │
│  │                                              │   │
│  │  Expected salary at retirement               │   │
│  │  ₹75,000/month                              │   │
│  │  ━━━━━━━━━━━━━━━━━░░░░░ (slider)           │   │
│  │                                              │   │
│  │  ─────────────────────────────────────────   │   │
│  │                                              │   │
│  │  📊 Your Estimated Monthly Pension           │   │
│  │                                              │   │
│  │  ┌──────────────────────────────────┐       │   │
│  │  │                                  │       │   │
│  │  │     ₹ 15,000 / month              │       │   │
│  │  │     (Maximum pension cap)         │       │   │
│  │  │                                  │       │   │
│  │  │     Starting at age 58            │       │   │
│  │  │                                  │       │   │
│  │  └──────────────────────────────────┘       │   │
│  │                                              │   │
│  │  Pension Formula:                            │   │
│  │  Pensionable Salary × 0.00833 × Service     │   │
│  │  ₹15,000 × 0.00833 × 29 years               │   │
│  │  = ₹3,625/month (capped at ₹15,000)        │   │
│  │                                              │   │
│  │  💡 Defer pension to age 60 → +4% = ₹3,770  │   │
│  │  💡 Work 5 more years → pension doubles     │   │
│  │                                              │   │
│  │  🤖 AI Insight:                              │   │
│  │  "To qualify for pension, you need 10       │   │
│  │  years of service. You currently have 3.    │   │
│  │  Keep contributing for 7 more years to      │   │
│  │  unlock your monthly pension."              │   │
│  │                                              │   │
│  │  [Download Projection (PDF)]                │   │
│  │  [Explain in Hindi →]                        │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  📋 Requirements for pension:                        │
│  ✓ 10+ years of service                             │
│  ✓ Age 58 (or 50 for early pension with reduction)  │
│  ✓ Salary cap of ₹15,000/month for calculation      │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **3 interactive sliders** — service years, years to retirement, expected salary
- **Live calculation** — pension updates as sliders move
- **Formula shown** — transparent, not hidden
- **AI insights** — tips to increase pension (defer to 60, work more years)
- **Eligibility check** — "You need 7 more years to qualify"
- **Hindi translation** — one tap

**AI Element:**
- AI generates personalized advice based on current service years:
  - If < 10 years: "You need X more years to qualify for monthly pension"
  - If 10-20 years: "Your pension will be ₹X. Working 5 more years doubles it."
  - If 20+ years: "You qualify for maximum pension. Consider deferring to age 60 for +4%."

---

### Page 8: PF Transfer Wizard
**Route:** `/transfer`
**Purpose:** Simplify Form 13 — transfer old PF to new employer

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  ← Back      🔄 Transfer PF                          │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  🤖 AI Found Something Important!            │   │
│  │                                              │   │
│  │  You have ₹1,20,000 in an old PF account     │   │
│  │  from your previous employer:                │   │
│  │                                              │   │
│  │  Previous Employer: TechMahindra Ltd         │   │
│  │  PF Account: MH/PUN/0012345/000/0001        │   │
│  │  Balance: ₹1,20,000                          │   │
│  │  Last contribution: May 2023                 │   │
│  │                                              │   │
│  │  ⚠️ This account is inactive (3+ years).     │   │
│  │  It will stop earning interest if not       │   │
│  │  transferred.                                │   │
│  │                                              │   │
│  │  Benefits of transferring:                   │   │
│  │  ✓ Adds 4 years to your pension service      │   │
│  │  ✓ Keeps EDLI ₹7L life cover active          │   │
│  │  ✓ Avoids TDS on early withdrawal            │   │
│  │  ✓ All money in one account = simpler        │   │
│  │                                              │   │
│  │  [Transfer Now →]                           │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌─── TRANSFER FORM ───────────────────────────┐   │
│  │  Transfer From: TechMahindra Ltd            │   │
│  │  Transfer To: Current employer (Infosys)    │   │
│  │                                              │   │
│  │  Amount to transfer: ₹1,20,000             │   │
│  │  Pension service years: 4 years added      │   │
│  │                                              │   │
│  │  [✓] I confirm these details are correct   │   │
│  │                                              │   │
│  │  [Submit Transfer Request →]                │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──── SUCCESS ────────────────────────────────┐   │
│  │  ✅ Transfer Request Submitted!             │   │
│  │                                              │   │
│  │  Transfer ID: TRF-2026-08-0007              │   │
│  │  ETA: 15-20 business days                    │   │
│  │                                              │   │
│  │  After transfer, your total balance will    │   │
│  │  be ₹4,44,580 and your service years will   │   │
│  │  count as 7 years, 2 months.                 │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **AI proactively identifies old accounts** — "We found ₹1.2L you left behind"
- **Benefits explained** — pension service years, EDLI continuity, TDS avoidance
- **One-page form** — current employer auto-detected, old account auto-found
- **Impact summary** — "After transfer: ₹4.4L total, 7 years service"

**AI Element:**
- AI scans mock service history and identifies inactive accounts
- AI explains why transfer is better than withdrawal (TDS, pension, compound interest)

---

### Page 9: EDLI Insurance / Nominee
**Route:** `/insurance`
**Purpose:** Make members aware of their ₹7L free life insurance

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  ← Back     🛡️ EDLI Insurance                       │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Your Life Insurance Coverage                │   │
│  │                                              │   │
│  │  ₹ 7,00,000                                 │   │
│  │                                              │   │
│  │  Free. No premiums. Auto-active.            │   │
│  │  As long as your employer contributes        │   │
│  │  to EPF, you're covered.                     │   │
│  │                                              │   │
│  │  📊 That's more than most term plans         │   │
│  │  that charge ₹3,000-5,000/year!             │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Nominee Details                            │   │
│  │                                              │   │
│  │  ✅ Nominee: Sunita Devi (Wife)              │   │
│  │  ✅ Relationship: Spouse                     │   │
│  │  ✅ Updated: January 2026                    │   │
│  │                                              │   │
│  │  [Update Nominee →]                         │   │
│  │  [Add second nominee →]                     │   │
│  └──────────────────────────────────────────────┘   │
│                                                      ││  ┌──────────────────────────────────────────────┐   │
│  │  How to Claim EDLI (if needed)              │   │
│  │                                              │   │
│  │  In case of member's death, the nominee      │   │
│  │  can claim:                                  │   │
│  │                                              │   │
│  │  1. EPF balance — Full amount                │   │
│  │  2. EDLI insurance — Up to ₹7,00,000        │   │
│  │  3. Monthly pension — If 10+ years service  │   │
│  │                                              │   │
│  │  Required documents:                        │   │
│  │  • Death certificate                         │   │
│  │  • Nominee's Aadhaar & bank details         │   │
│  │  • Member's UAN                              │   │
│  │  • Claim form (we'll guide you)              │   │
│  │                                              │   │
│  │  [Start Death Claim (for family) →]         │   │
│  │  [Download info for family (PDF) →]          │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  🤖 AI Tip:                                          │
│  "Share this page with your family. If something    │
│  happens to you, they'll know exactly how to        │
│  claim ₹7L insurance + your full PF balance."      │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **₹7 lakh as hero number** — most members don't know this exists
- **Comparison** — "more than most term plans" for context
- **Nominee status** — verified, updatable
- **Death claim guidance** — step-by-step for family members
- **Shareable PDF** — family can access this if member is gone

**AI Element:**
- AI suggests: "Share this page with your family" — practical action
- AI explains claim process in simple language for non-technical family members

---

### Page 10: Help & AI Chatbot
**Route:** `/help`
**Purpose:** Replace government FAQ page with conversational AI

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│  ← Back      ❓ Help & Support                        │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  🤖 Ask MeraPF AI                           │   │
│  │                                              │   │
│  │  ┌──────────────────────────────────────┐   │   │
│  │  │  You: What's the difference between   │   │   │
│  │  │  EPF and EPS?                         │   │   │
│  │  │                                        │   │   │
│  │  │  MeraPF: EPF is your retirement        │   │   │
│  │  │  savings — 12% of your salary goes    │   │   │
│  │  │  in, plus a matching amount from      │   │   │
│  │  │  your employer. It earns 8.25%        │   │   │
│  │  │  interest. EPS is your pension —      │   │   │
│  │  │  a portion of your employer's         │   │   │
│  │  │  contribution goes here to fund       │   │   │
│  │  │  your monthly pension after age 58.   │   │   │
│  │  └──────────────────────────────────────┘   │   │
│  │                                              │   │
│  │  [Type your question...]           [Send]   │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Quick Questions (tap to ask)                │   │
│  │                                              │   │
│  │  • How do I withdraw my PF?                  │   │
│  │  • What is EDLI?                             │   │
│  │  • How is my pension calculated?             │   │
│  │  • Can I withdraw while employed?            │   │
│  │  • What happens if I change jobs?            │   │
│  │  • My claim is rejected, what to do?         │   │
│  │  • What is UAN?                              │   │
│  │  • How do I transfer my old PF?              │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Still need help?                            │   │
│  │  [File a Grievance →]                       │   │
│  │  [Find EPFO Office →]                        │   │
│  │  [Call: 1800-118-005]                       │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Key Elements:**
- **Conversational AI** — OpenAI API powered, context-aware
- **Quick question chips** — common questions one tap away
- **Escalation paths** — grievance, office finder, phone
- **Bilingual** — asks and answers in Hindi or English

**AI Element:**
- OpenAI API integration for natural language Q&A
- Context injection: user's mock profile data, balance, service years, claim history
- Responses in user's selected language
- Fallback: "I can help with PF, pension, and insurance questions. For account-specific issues, please file a grievance."

---

### Modal 1: UAN Finder
**Route:** Overlay (not a page)
**Purpose:** Help users who don't know their UAN

```
┌─────────────────────────────────────────┐
│  🔍 Find Your UAN                       │
│                                          │
│  Enter any one of these:                 │
│                                          │
│  ○ Aadhaar Number                        │
│  ○ PAN Number                            │
│  ○ Member ID (from payslip)             │
│  ○ Mobile Number                         │
│                                          │
│  [_______________]                       │
│  [Get OTP →]                             │
│                                          │
│  Your UAN: 100123456789                  │
│  [Use this to login →]                   │
└─────────────────────────────────────────┘
```

### Modal 2: KYC Update
**Route:** `/kyc` (page or modal)
**Purpose:** Show KYC status, allow updates

```
┌─────────────────────────────────────────┐
│  KYC Status                              │
│                                          │
│  Aadhaar   ✅ Verified (****7890)        │
│  PAN       ✅ Verified (ABCDE1234F)      │
│  Bank      ✅ Verified (HDFC ****1234)   │
│  Mobile    ✅ Verified (+91****5678)     │
│                                          │
│  All verified. You can file claims.     │
│                                          │
│  [Update Aadhaar →]                      │
│  [Update Bank →]                         │
│  [Update PAN →]                          │
└─────────────────────────────────────────┘
```

### Modal 3: Language Selector
**Route:** Global overlay
**Purpose:** One-tap language switch

```
┌──────────────────────────┐
│  Choose your language     │
│                           │
│  हिंदी    ✓ (selected)   │
│  English                  │
│  मराठी                    │
└──────────────────────────┘
```

---

## 9. User Flows

### Flow 1: First-Time Login → Dashboard
```
User arrives → Landing page → Enters UAN + password →
OTP screen (auto-filled in demo: 1234) → Dashboard loads
  → Greeting in Hindi → Sees balance, 3 schemes, EDLI
  → "Did you know?" card about EDLI
```

### Flow 2: Withdraw PF (Complete Journey)
```
Dashboard → [Withdraw PF] → AI Eligibility Checker →
  Q1: Why? (Medical) → Q2: Service (auto: 3.2 yrs) →
  Q3: Employed? (Yes) → Result: Eligible, ₹1,62,290 →
  [Start Withdrawal] → 4-step wizard →
    Step 1: Type (auto: Advance) →
    Step 2: Verify KYC (auto: verified) →
    Step 3: Amount + AI tip →
    Step 4: Review + Submit →
  Success screen (Claim ID, ETA Aug 29) →
  [Track Claim] → Claim status page
```

### Flow 3: Transfer Old PF
```
Dashboard → AI suggests "₹1.2L found in old account" →
  [Transfer Now] → Transfer wizard →
  Confirm old + new employer → Submit →
  Success (ETA 15-20 days, new total ₹4.4L)
```

### Flow 4: Calculate Pension
```
Dashboard → [Pension Calculator] →
  Sliders auto-set (3 years service, 26 to retirement) →
  See ₹15,000/month (if 10+ years) →
  AI insight: "Need 7 more years to qualify" →
  Adjust slider → See pension change →
  [Download Projection]
```

### Flow 5: File Grievance
```
Dashboard → Help → [File Grievance] →
  Select category → Describe issue → Submit →
  Grievance ID → Track status
```

### Flow 6: Check EDLI / Nominee
```
Dashboard → [EDLI Card] → Insurance page →
  See ₹7L coverage → Check nominee →
  [Download info for family]
```

---

## 10. UI/UX Strategy

### Design Philosophy: "Fintech Warmth, Not Government Cold"

| Principle | Current EPFO | MeraPF |
|-----------|-------------|--------|
| **Aesthetic** | Government blue, tables, institutional | Fintech warm — think Cred/PhonePe/Groww |
| **Tone** | Bureaucratic, form-based | Conversational, guide-based |
| **Color** | Navy blue (#000080), white, grey | Saffron-orange (#FF6B35) primary, deep navy (#1A237E) secondary, warm white (#FAFAFA) background |
| **Typography** | System default, small | Inter (English) + Noto Sans Devanagari (Hindi), 16px base |
| **Cards** | None — table layout | Cards with subtle shadows, rounded 12px corners |
| **Animations** | None | Subtle — fade-in on load, slide for wizard steps, success confetti |
| **Icons** | Generic government | Lucide/Heroicons — friendly, consistent |
| **Data viz** | Tables only | Bar charts, progress bars, donut charts (Recharts) |
| **Mobile** | Not responsive | Mobile-first, sticky bottom nav, large tap targets |

### Color Palette

```
Primary:     #FF6B35 (saffron-orange — warm, Indian, approachable)
Secondary:   #1A237E (deep navy — trust, stability)
Success:     #00C853 (green)
Warning:     #FFB300 (amber)
Error:       #E53935 (red)
Background:  #FAFAFA (warm white)
Card BG:     #FFFFFF
Text Dark:   #212121
Text Light:  #757575
Border:      #E0E0E0
```

### Typography Scale

```
Display:    32px / 700 weight (balance numbers)
Heading:    24px / 600 weight (page titles)
Subheading: 18px / 600 weight (section titles)
Body:       16px / 400 weight (default text)
Small:      14px / 400 weight (labels, meta)
Caption:    12px / 400 weight (disclaimers)
```

### Component Library

| Component | Library | Customization |
|-----------|---------|---------------|
| **Framework** | Next.js 14 (App Router) | — |
| **Styling** | Tailwind CSS | Custom theme config |
| **UI Components** | shadcn/ui (Radix + Tailwind) | Card, Button, Dialog, Tabs, Toast |
| **Charts** | Recharts | Bar, Donut, Progress |
| **Icons** | lucide-react | Consistent set |
| **Forms** | React Hook Form + Zod | Validation |
| **Animations** | Framer Motion | Page transitions, success |
| **Fonts** | next/font (Inter + Noto Sans Devanagari) | Self-hosted |

### Mobile-First Strategy

```
Breakpoints:
- Mobile (default):  375px - 767px (primary design target)
- Tablet:             768px - 1023px
- Desktop:            1024px+ (secondary — works but not optimized for)

Mobile-specific:
- Sticky bottom nav (Dashboard | Passbook | Claims | Help)
- Pull-to-refresh on passbook/claims
- Horizontal scroll for 3-scheme cards
- 48px minimum tap target
- No hover states (touch only)
- Reduced animations (respects prefers-reduced-motion)
```

### Accessibility Strategy

```
WCAG 2.1 Level AA compliance:
- Color contrast: 4.5:1 for body text, 3:1 for large text
- Screen reader: ARIA labels on all interactive elements
- Keyboard navigation: full tab order, visible focus
- Alt text: all icons have aria-label
- Language: lang attribute switches with language toggle
- Font size: supports 200% zoom without layout break
- No color-only meaning: icons + text labels always
```

### Performance Strategy

```
Target: < 3s load on 3G
- Next.js SSG (static pages) + ISR where needed
- Images: next/image with lazy loading
- Fonts: self-hosted, font-display: swap
- JS: minimal, no heavy libraries
- CSS: Tailwind purged
- Mock API: JSON files, no network latency
- No third-party scripts (analytics, etc.)
```

---

## 11. Technical Architecture

### Tech Stack

```
Frontend:        Next.js 14 (App Router) + TypeScript
Styling:         Tailwind CSS + shadcn/ui
State:           React Context + useState (no Redux needed)
Charts:          Recharts
AI:              OpenAI API (GPT-4o-mini for chat, GPT-4o for explanations)
Mock Data:       JSON files in /data folder
Deployment:      Vercel (free tier)
Video:           Loom or YouTube (2-minute demo)
```

### Architecture Diagram

```
┌─────────────────────────────────────────────┐
│              Browser (Client)                │
│  Next.js App (SSG pages + client components) │
│  ┌─────────┐ ┌─────────┐ ┌──────────────┐   │
│  │ Dashboard│ │ Passbook│ │ Claims Wizard │   │
│  └────┬────┘ └────┬────┘ └──────┬───────┘   │
│       │           │              │            │
│  ┌────┴───────────┴──────────────┴───────┐  │
│  │        React Context (User State)       │  │
│  │  { profile, passbook, claims, kyc }     │  │
│  └───────────────────┬────────────────────┘  │
│                      │                        │
│  ┌───────────────────┴────────────────────┐  │
│  │         Mock Data Layer (JSON)          │  │
│  │  /data/user.json /data/passbook.json    │  │
│  │  /data/claims.json /data/old-accounts   │  │
│  └───────────────────┬────────────────────┘  │
│                      │                        │
│  ┌───────────────────┴────────────────────┐  │
│  │      AI Service (Client → API Route)    │  │
│  │  /api/ai/explain    — explain status    │  │
│  │  /api/ai/eligibility — check withdraw   │  │
│  │  /api/ai/pension    — calculate pension │  │
│  │  /api/ai/chat       — general Q&A       │  │
│  └───────────────────┬────────────────────┘  │
│                      │                        │
└──────────────────────┼────────────────────────┘
                       │
                ┌──────┴──────┐
                │  OpenAI API  │
                │  GPT-4o-mini │
                └─────────────┘
```

### API Routes (Next.js Server Routes)

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/ai/explain` | POST | Explain claim status in plain language |
| `/api/ai/eligibility` | POST | Check withdrawal eligibility based on answers |
| `/api/ai/pension` | POST | Calculate pension with explanation |
| `/api/ai/chat` | POST | General chatbot Q&A |
| `/api/ai/insight` | POST | Generate passbook insights |

### Environment Variables

```bash
OPENAI_API_KEY=sk-...  # For AI features
NEXT_PUBLIC_DEMO_UAN=100123456789
NEXT_PUBLIC_DEMO_OTP=1234
```

---

## 12. Mock Data Strategy

### Mock User Profile
```json
{
  "uan": "100123456789",
  "name": "Rajesh Kumar",
  "nameHindi": "राजेश कुमार",
  "dob": "1994-03-15",
  "mobile": "+91****5678",
  "email": "r****@gmail.com",
  "currentEmployer": "Infosys Limited",
  "previousEmployer": "TechMahindra Ltd",
  "dateOfJoining": "2023-06-01",
  "serviceYears": 3.2,
  "kyc": {
    "aadhaar": "verified",
    "aadhaarNumber": "XXXX-XXXX-7890",
    "pan": "verified",
    "panNumber": "ABCDE1234F",
    "bank": "verified",
    "bankName": "HDFC Bank",
    "bankAccount": "XXXX-XXXX-1234",
    "mobile": "verified",
    "email": "verified"
  },
  "nominee": {
    "name": "Sunita Devi",
    "relationship": "Spouse",
    "updated": "2026-01-15"
  }
}
```

### Mock Passbook Data
```json
{
  "totalBalance": 324580,
  "employeeShare": 162290,
  "employerShare": 126710,
  "epsShare": 35580,
  "interestRate": 8.25,
  "interestEarned": 24180,
  "contributions": [
    { "month": "Aug 2026", "employee": 5040, "employer": 1550, "eps": 1250, "status": "credited" },
    { "month": "Jul 2026", "employee": 5040, "employer": 1550, "eps": 1250, "status": "credited" },
    ...
  ],
  "oldAccounts": [
    {
      "employer": "TechMahindra Ltd",
      "pfAccount": "MH/PUN/0012345/000/0001",
      "balance": 120000,
      "lastContribution": "2023-05-01",
      "serviceYears": 4
    }
  ]
}
```

### Mock Claims Data
```json
{
  "activeClaims": [
    {
      "id": "CLM-2026-08-0042",
      "type": "PF Advance (Medical)",
      "amount": 162290,
      "filedDate": "2026-08-24",
      "status": "processing",
      "stage": 3,
      "totalStages": 6,
      "stages": ["Filed", "Received", "Processing", "Approved", "Disbursing", "Settled"],
      "eta": "2026-08-29",
      "autoSettlement": true
    }
  ],
  "pastClaims": [
    {
      "id": "CLM-2026-05-0118",
      "type": "PF Advance (Education)",
      "amount": 50000,
      "filedDate": "2026-05-16",
      "settledDate": "2026-05-20",
      "status": "settled",
      "settlementDays": 4
    },
    {
      "id": "CLM-2025-11-0093",
      "type": "Transfer",
      "amount": 120000,
      "filedDate": "2025-11-07",
      "settledDate": "2025-11-15",
      "status": "settled",
      "settlementDays": 8
    }
  ]
}
```

### Mock Withdrawal Rules Engine
```json
{
  "categories": [
    {
      "reason": "Medical",
      "minService": 0,
      "maxAmount": "min(employeeShare, 6 * monthlySalary)",
      "form": "Form 31",
      "frequency": "unlimited"
    },
    {
      "reason": "Marriage",
      "minService": 12,
      "maxAmount": "50% of employeeShare",
      "form": "Form 31",
      "frequency": "5 times"
    },
    {
      "reason": "Education",
      "minService": 12,
      "maxAmount": "50% of employeeShare",
      "form": "Form 31",
      "frequency": "10 times"
    },
    {
      "reason": "House purchase",
      "minService": 12,
      "maxAmount": "min(24 * monthlySalary, totalBalance * 0.75)",
      "form": "Form 31",
      "frequency": "5 times"
    },
    {
      "reason": "Unemployed",
      "minService": 0,
      "maxAmount": "75% after 1 month, 100% after 12 months",
      "form": "Form 19 + 10C",
      "frequency": "once"
    },
    {
      "reason": "Retirement",
      "minService": 0,
      "maxAmount": "100%",
      "form": "Form 19 + 10D",
      "frequency": "once"
    }
  ],
  "minBalanceRule": "25% of total contributions must remain",
  "taxRule": "TDS if < 5 years service and withdrawal > ₹50,000"
}
```

---

## 13. AI Integration Plan

### AI Feature Matrix

| Feature | AI Model | Input | Output |
|---------|----------|-------|--------|
| **Eligibility explanation** | GPT-4o-mini | User answers + rules engine result | Plain-language explanation of eligibility + amount |
| **Claim status explanation** | GPT-4o-mini | Status code + claim details | "Your claim is being processed. Expected by Aug 29." |
| **Pension advice** | GPT-4o-mini | Service years, age, salary | Personalized pension advice + tips |
| **Passbook insight** | GPT-4o-mini | Contribution history | "Your corpus is growing ₹60K/year..." |
| **Chatbot Q&A** | GPT-4o-mini | User question + context (profile, balance) | Conversational answer about EPF/EPS/EDLI |
| **Transfer recommendation** | GPT-4o-mini | Old account data | "Transfer ₹1.2L to add 4 years of pension service..." |

### Prompt Engineering

#### System Prompt (shared across features)
```
You are MeraPF AI, an assistant for the MeraPF app — a reimagined EPFO 
(Employees' Provident Fund) portal for Indian citizens. 

You help users understand their PF balance, withdrawals, pension, 
and EDLI insurance in simple, friendly language.

Rules:
- Use simple Hindi/English based on user's language preference
- Never use form numbers (Form 19, 10C, 31) — use plain descriptions
- Always explain WHY, not just WHAT
- If you don't know, say so — never make up EPFO rules
- Be warm but not overly casual — this is about people's money
- Use ₹ symbol, not "rupees" or "INR"

User context: {user_profile_json}
```

#### Feature-Specific Prompts

**Eligibility Explanation:**
```
User wants to withdraw PF for: {reason}
Service years: {service_years}
Employment status: {employment_status}
Monthly salary: {monthly_salary}
Employee share: {employee_share}
Total balance: {total_balance}

Based on EPFO 2026 rules:
- Eligible: {yes/no}
- Max amount: {amount}
- Form needed: {form} (don't show form name to user)
- Minimum balance must remain: 25%

Explain this to the user in {language}. Include:
1. Whether they're eligible and why
2. Exact amount they can withdraw and how it's calculated
3. What happens to their remaining balance
4. Any tax implications
```

**Claim Status:**
```
Claim status code: {status_code}
Claim type: {claim_type}
Amount: {amount}
Filed date: {filed_date}
Auto-settlement eligible: {auto_settlement}

Explain this status to the user in {language}. Include:
1. What the current status means in plain language
2. Expected timeline (use auto-settlement rules: < ₹5L = 72 hours, else 7-15 days)
3. Whether any action is needed from the user
4. What happens next
```

### AI Cost Estimation

```
GPT-4o-mini pricing: $0.150/1M input, $0.600/1M output tokens
Average conversation: ~500 input + 200 output tokens = ~$0.0002/call

Hackathon demo (100 calls): ~$0.02
```

---

## 14. Build Schedule (4 Days)

### Day 1: August 24 (Today) — Foundation

| Time | Task | Deliverable |
|------|------|-------------|
| Evening | Set up Next.js project + Tailwind + shadcn/ui | Skeleton app running |
| Evening | Create mock data files (user, passbook, claims) | /data/*.json |
| Evening | Build layout shell (header, bottom nav, language toggle) | App frame |
| Evening | Implement mock login page | /login works with demo creds |
| Night | Build dashboard page (balance cards, 3 schemes, EDLI) | /dashboard |

### Day 2: August 25 — Core Pages

| Time | Task | Deliverable |
|------|------|-------------|
| Morning | Build passbook page (chart + transaction list) | /passbook |
| Morning | Build AI eligibility checker (3-question quiz + result) | /withdraw/check |
| Afternoon | Build claim filing wizard (4-step) | /claim/file |
| Afternoon | Build claim status tracker | /claims |
| Evening | Integrate OpenAI API for eligibility explanation | AI works for checker |
| Night | Test all flows end-to-end | No crashes |

### Day 3: August 26 — AI Features + Polish

| Time | Task | Deliverable |
|------|------|-------------|
| Morning | Build pension calculator with sliders + AI | /pension/calculator |
| Morning | Build PF transfer wizard | /transfer |
| Afternoon | Build EDLI insurance page | /insurance |
| Afternoon | Build AI chatbot help page | /help |
| Evening | Integrate AI for claim status + passbook insights | AI across all pages |
| Night | Hindi/Marathi translations for all pages | Bilingual |
| Night | Polish: animations, transitions, success states | Feels premium |

### Day 4: August 27 — Final Push + Submit

| Time | Task | Deliverable |
|------|------|-------------|
| Morning | Mobile testing + responsive fixes | Works on phone |
| Morning | Accessibility pass (contrast, ARIA, keyboard) | WCAG AA |
| Afternoon | Performance optimization (images, fonts, lazy) | < 3s load |
| Afternoon | Deploy to Vercel | Live URL |
| Evening | Record 2-minute demo video | Video done |
| Evening | Write 250-word project summary | Summary done |
| Night | Final testing on live URL | Everything works |
| Night | **Submit before 8 PM IST August 28** | ✅ Submitted |

---

## 15. Submission Checklist

- [ ] Live public URL (Vercel) — opens without login request
- [ ] Demo credentials visible on login page (UAN: 100123456789, OTP: 1234)
- [ ] 2-minute video (1 min demo + 1 min explanation)
- [ ] 250-word project summary
- [ ] Mobile-responsive (test on 375px viewport)
- [ ] All 10 pages functional
- [ ] AI features working (at least 3 AI interactions)
- [ ] Hindi language toggle works
- [ ] Mock data clearly disclosed
- [ ] No government logos used
- [ ] No real Aadhaar/PAN/OTP data
- [ ] Built with Codex/OpenAI (documented in summary)

---

## 16. What's Mocked vs Real

| Component | Status | Notes |
|-----------|--------|-------|
| User login | **Mock** | Pre-filled demo UAN + OTP 1234 |
| Passbook data | **Mock** | JSON file with 36 months of fake contributions |
| Claim filing | **Mock** | Generates fake claim ID, simulates submission |
| Claim status | **Mock** | Pre-programmed status progression |
| KYC verification | **Mock** | All pre-verified in mock data |
| PF transfer | **Mock** | Fake old account, simulated transfer |
| Bank details | **Mock** | Fake HDFC account ending 1234 |
| Aadhaar/PAN | **Mock** | Masked numbers, no real data |
| AI explanations | **Real** | OpenAI API GPT-4o-mini |
| AI chatbot | **Real** | OpenAI API with context injection |
| Pension calculation | **Real logic** | Formula implemented in code |
| Eligibility check | **Real logic** | Rules engine in code |

---

## 17. Scalability Vision

### How This Could Work at Scale (for hackathon judges)

```
Phase 1: Prototype (Now)
- Mock data, AI explanations via OpenAI
- Proves UX concept and AI value

Phase 2: Integration (Future)
- Replace mock data with EPFO API (API Setu / UMANG APIs)
- Real OTP via SMS gateway
- Real claim filing via EPFO backend
- Aadhaar e-KYC via UIDAI

Phase 3: Scale (Vision)
- Serve 70M+ users
- Edge deployment (CDN across India)
- Offline-first PWA for low connectivity
- Voice-based interface for low-literacy users
- Regional language support (12+ languages)
- Integration with DigiLocker for document verification
- AI-powered claim fraud detection
- Predictive claim processing time

Infrastructure:
- Next.js on Vercel/AWS with edge functions
- Redis for session/cache
- PostgreSQL for user data
- OpenAI API with caching layer
- CloudFront CDN for static assets
- Multi-region deployment (Mumbai + Delhi + Bangalore)
```

---

## 18. Success Metrics

### Hackathon Success Criteria (from Brief)

| Criterion | How MeraPF Addresses It |
|-----------|------------------------|
| **Real and important user problem** | 70M users, extensively documented pain points |
| **Main journey works** | Login → Dashboard → Withdraw → Claim → Track (all functional) |
| **Simpler, clearer, accessible** | 3-question quiz vs 13 rules, AI explanations, mobile-first |
| **Thoughtful product thinking** | Consolidated 5 portals, EDLI awareness, pension calculator, transfer nudges |
| **End-to-end thinking** | Backend (mock), infrastructure (Vercel), AI layer, accessibility, performance |
| **Honesty** | Mock data clearly disclosed, no government logos, limitations documented |

### Demo Impact Metrics (What Judges Will Feel)

| Moment | Current EPFO | MeraPF |
|--------|-------------|--------|
| **Login** | Captcha, timeout, confusion | Demo creds visible, 1 tap, instant |
| **Find balance** | Wrong portal, wrong login, table | Dashboard hero number, instant |
| **Understand EPF/EPS/EDLI** | Read FAQ page | 3 cards on dashboard, explained |
| **Check withdrawal eligibility** | Read 13 rules, guess | 3-question AI quiz, instant answer |
| **File a claim** | Pick form number, fill 15 fields | 4-step wizard, auto-filled, 2 minutes |
| **Track claim** | "Submitted at Portal" | Visual progress, AI ETA, plain language |
| **Know about EDLI** | Buried in FAQ | Prominent card, ₹7L amount |
| **Plan pension** | No calculator exists | Interactive sliders, AI advice |
| **Transfer old PF** | "File Form 13" | AI found ₹1.2L, explains benefits, 1-page form |

---

## Appendix A: EPFO Rules Reference (Encoded in App)

### EPF Scheme (Employees' Provident Fund)
- Employee contributes 12% of basic + DA
- Employer contributes 12% (3.67% to EPF + 8.33% to EPS, capped at ₹15,000 salary)
- Interest rate: 8.25% (FY 2025-26)
- Tax-free after 5 years of continuous service

### EPS Scheme (Employees' Pension Scheme)
- Pension = Pensionable Salary × 0.00833 × Service Years
- Pensionable Salary capped at ₹15,000/month
- Maximum pension: ₹15,000/month
- Eligibility: 10+ years of service, age 58
- Early pension from age 50 (reduced amount)
- Defer to age 60: +4% per year
- 2026 rule: 36-month waiting period for withdrawal

### EDLI Scheme (Employees' Deposit Linked Insurance)
- Free life insurance: up to ₹7,00,000
- Funded by employer (0.50% of wages)
- No employee contribution
- Active while member is in service
- Nominee receives amount on member's death

### Withdrawal Rules (2026 Updates)
- 13 provisions merged into 3 categories: Essential, Housing, Special
- 100% withdrawal of eligible balance (employee + employer share)
- 25% minimum balance must remain
- 12-month minimum service for partial withdrawals (reduced from 5-7 years)
- Education: up to 10 times, Marriage: up to 5 times
- 75% after 1 month unemployment, 100% after 12 months
- Auto-settlement for claims ≤ ₹5 lakh (target: 72 hours)
- 20-day claim settlement mandate
- 12% interest penalty for EPFO delays

---

## Appendix B: Competitive Analysis

| App/Portal | What They Do Well | What MeraPF Does Better |
|------------|-------------------|------------------------|
| **EPFO Portal** | Official, has all data | Everything — UX, AI, mobile, plain language |
| **UMANG** | One app for many services | Focused PF experience, AI guidance, better UX |
| **DigiLocker** | Document storage | Not relevant — different purpose |
| **PhonePe/Cred** | Great fintech UX | Inspiration for MeraPF's design language |
| **Groww/Zerodha** | Investment dashboards | Inspiration for passbook visualization |
| **EPFO app (official)** | Exists but poorly rated | MeraPF is what the official app should be |

---

*End of PRD. This document is the blueprint for building MeraPF — a reimagined EPFO portal that puts citizens first, uses AI to explain complex rules, and makes every Indian worker an expert on their own financial security.*