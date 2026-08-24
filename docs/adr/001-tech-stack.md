# ADR-001: Tech Stack and Architecture Decisions

**Date:** 2026-08-24
**Status:** Accepted

## Context

Building MeraPF for the Build What Moves India hackathon with a 4-day deadline.
Need a fast, mobile-first, AI-powered prototype that can be deployed publicly.

## Decisions

### 1. Next.js 14 App Router + TypeScript

**Rationale:** Fast dev experience, SSG for performance, API routes for AI calls,
built-in font optimization, image optimization. TypeScript for safety in a fast build.

### 2. Tailwind CSS + shadcn/ui

**Rationale:** Rapid UI development, consistent design system, accessible components
(Radix primitives), no custom CSS needed. shadcn/ui gives ownership of components.

### 3. Mock JSON data (no backend)

**Rationale:** Hackathon constraint — no real government APIs allowed. JSON files in
/data/ are simple to modify and clearly mock. State managed via React Context.

### 4. OpenAI GPT-4o-mini for AI features

**Rationale:** Hackathon requires OpenAI/Codex usage. GPT-4o-mini is cheap ($0.0002/call),
fast, and good enough for plain-language explanations. API key stays server-side
in Next.js API routes.

### 5. Framer Motion for animations

**Rationale:** Smooth page transitions, step wizard slides, success celebrations.
Respects prefers-reduced-motion. Lightweight enough for mobile.

### 6. React Context for i18n (not next-intl)

**Rationale:** 3 languages only, simple string mapping. Avoids heavy i18n library
overhead. A `t('key')` function with language context is sufficient.

### 7. Mobile-first, single responsive layout

**Rationale:** Most Indian users are mobile-first. Design at 375px first, scale up.
Sticky bottom nav (Dashboard/Passbook/Claims/Help) for thumb navigation.

## Consequences

- No real backend → all data is mock, clearly disclosed
- No real auth → demo credentials on login page
- AI features require OPENAI_API_KEY env var
- Deploy on Vercel free tier (sufficient for demo)