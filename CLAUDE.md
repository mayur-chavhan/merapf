# MeraPF — Reimagined EPFO Member Portal

## Project Overview

MeraPF is a hackathon project for **Build What Moves India** (OpenAI/Codex).
It reimagines the EPFO Member Portal — making PF, Pension, and EDLI Insurance
simple, clear, and AI-guided for 70M+ Indian salaried workers.

**Deadline:** August 28, 2026, 8:00 PM IST
**Built with:** Next.js 14 + TypeScript + Tailwind + shadcn/ui + OpenAI API
**Deploy on:** Vercel (live public URL)

## Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui (Radix + Tailwind)
- **Charts:** Recharts
- **Icons:** lucide-react
- **Forms:** React Hook Form + Zod
- **Animations:** Framer Motion
- **Fonts:** next/font (Inter + Noto Sans Devanagari)
- **AI:** OpenAI API (GPT-4o-mini) via Next.js API routes
- **Mock Data:** JSON files in `/data` folder
- **Deployment:** Vercel

## Architecture

- Mock data only — NO real government APIs, NO real Aadhaar/PAN/OTP
- All AI features go through `/api/ai/*` server routes (key stays server-side)
- Mobile-first, PWA-ready, < 3s load on 3G
- WCAG 2.1 Level AA accessibility
- Hindi + English + Marathi language support

## Key Commands

- `npm run dev` — start dev server on :3000
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run type-check` — TypeScript compiler check

## Code Standards

- TypeScript strict mode enabled
- Functional components with hooks — no class components
- Tailwind utility classes — no custom CSS unless necessary
- File naming: kebab-case for files, PascalCase for components
- API routes in `/app/api/` directory
- Mock data in `/data/` directory as JSON files
- All text strings in components should support i18n via a `t()` function

## Design System

- **Primary color:** Saffron-orange (#FF6B35) — warm, Indian, approachable
- **Secondary:** Deep navy (#1A237E) — trust, stability
- **Success:** Green (#00C853)
- **Warning:** Amber (#FFB300)
- **Error:** Red (#E53935)
- **Background:** Warm white (#FAFAFA)
- **Cards:** White (#FFFFFF) with subtle shadow, 12px rounded corners
- **Typography:** Inter (English) + Noto Sans Devanagari (Hindi), 16px base
- **Mobile-first:** 375px primary, sticky bottom nav, 48px tap targets

## Git Workflow

- `main` — stable, deployable
- `feature/<name>` — each feature gets its own branch
- `fix/<name>` — bug fixes
- `polish/<name>` — UI/UX polish passes
- Squash merge to main after each feature is verified
- Each commit message: `type(scope): description` (conventional commits)

## Spec-Driven Development

This project uses Matt Pocock's spec-driven workflow:
1. PRD → PRD.md (done)
2. Issues → .scratch/ as vertical slices (tracer bullets)
3. Each issue → git branch → Claude Code/OpenCode builds → verify → merge

## Important Constraints

- NO government logos — this is NOT an official product
- NO real personal data — mock UAN, mock Aadhaar, mock PAN, mock bank
- Clearly disclose mock data on login page
- Demo credentials visible: UAN 100123456789, OTP 1234
- Must work on mobile (375px), tablet (768px), desktop (1024px+)
- Must load in < 3 seconds on 3G
