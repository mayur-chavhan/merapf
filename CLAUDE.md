# MeraPF — Reimagined EPFO Member Portal

## Project Overview

MeraPF is a hackathon project for **Build What Moves India** (OpenAI/Codex).
It reimagines the EPFO Member Portal — making PF, Pension, and EDLI Insurance
simple, clear, and AI-guided for 70M+ Indian salaried workers.

**Deadline:** August 28, 2026, 8:00 PM IST
**Built with:** Next.js 14 + TypeScript + Tailwind + shadcn/ui + UX4G + OpenAI API
**Deploy on:** Vercel (live public URL)

## Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui (Radix + Tailwind) + UX4G (`ux4g-web-components`)
  — UX4G supplies design tokens plus simple/static components (buttons, badges,
  inputs, nav/header/footer, tables); Radix primitives are kept (not replaced)
  for complex interactive components (Dialog, Tabs, Toast, Slider, Progress),
  restyled with UX4G tokens. See ADR-002.
- **Charts:** Recharts
- **Icons:** Hybrid — UX4G's native SVG icon set inside UX4G-supplied structural
  components; `lucide-react` for interior/signature elements (AI assistant,
  dashboard action cards, status indicators). See ADR-002.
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

Redesign direction and rationale: see `docs/adr/002-ux4g-redesign-direction.md`
and `CONTEXT.md` § Design Philosophy.

- **Primary color:** Facebook Blue (#1877F2) — supersedes India Saffron
  (#FF9933), which itself replaced the original #FF6B35. Applied to both
  Tailwind's `--primary` and UX4G's own independent `--ux4g-color-primary-*`
  scale (they're separate systems — see ADR-002).
- **Secondary:** Deep navy (#1A237E) — trust, stability. No longer doubles as
  a "Chakra-inspired accent" now that primary is blue, not saffron; still no
  literal Ashoka Chakra imagery.
- **Success:** Green (#00C853) — reserved for success/positive-balance states
  only, not used as a general brand color
- **Warning:** Amber (#FFB300)
- **Error:** Red (#E53935)
- **Background:** Warm white (#FAFAFA) light / near-black navy dark
- **Cards:** White (#FFFFFF) with subtle shadow, 12px rounded corners (light);
  dark navy-tinted (dark)
- **Typography:** Inter (English) + Noto Sans Devanagari (Hindi), 16px base
- **Tricolor motif:** saffron→white→green used as a recurring functional
  element (e.g. the dashboard's journey-path connector) — hardcoded to actual
  saffron/green hex, independent of the primary brand color, so it stays a
  genuine tricolor regardless of what the brand color is
- **Dark mode:** toggle next to the profile in the header
  (`components/theme-toggle.tsx`), drives both Tailwind's `.dark` class and
  UX4G's `data-theme="dark"` attribute. Full palette in `app/globals.css`'s
  `.dark` block.
- **Desktop shell:** full UX4G portal shell — header, breadcrumbs, footer;
  no persistent sidebar
- **Mobile-first:** 375px primary, sticky bottom nav (UX4G-restyled, kept
  rather than switched to an off-canvas menu), 48px tap targets
- **Branding:** institutional-but-honestly-branded — no Government of India
  wordmark styling, no national emblem/Chakra imagery, "MeraPF" branding
  stays prominent, persistent "unofficial demo" badge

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

## Skill routing

When the user's request matches an available skill, ALWAYS invoke it using the Skill
tool as your FIRST action. Do NOT answer directly, do NOT use other tools first.
The skill has specialized workflows that produce better results than ad-hoc answers.

Key routing rules:
- Product ideas, "is this worth building", brainstorming → invoke office-hours
- Bugs, errors, "why is this broken", 500 errors → invoke investigate
- Ship, deploy, push, create PR → invoke ship
- QA, test the site, find bugs → invoke qa
- Code review, check my diff → invoke review
- Update docs after shipping → invoke document-release
- Weekly retro → invoke retro
- Design system, brand → invoke design-consultation
- Visual audit, design polish → invoke design-review
- Architecture review → invoke plan-eng-review
- Save progress, checkpoint, resume → invoke checkpoint
- Code quality, health check → invoke health
