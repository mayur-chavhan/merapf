---
labels: [ready-for-agent]
---

# Project Skeleton, Mock Login & Language System

## What to build

Set up the Next.js 14 project with TypeScript, Tailwind CSS, shadcn/ui, and all dependencies. Create the mock login page and the i18n (Hindi/English/Marathi) language toggle system.

End-to-end behavior: A user visits the site, sees a warm login page with demo credentials displayed, can toggle between Hindi/English/Marathi, enters demo UAN + OTP, and lands on an empty dashboard shell.

## Acceptance criteria

- [ ] Next.js 14 project with App Router, TypeScript strict mode
- [ ] Tailwind CSS configured with custom theme (saffron #FF6B35, navy #1A237E)
- [ ] shadcn/ui installed with Button, Card, Input, Dialog components
- [ ] Login page at / with demo credentials visible (UAN: 100123456789, OTP: 1234)
- [ ] Language toggle (हिंदी/English/मराठी) working with React Context
- [ ] Mock auth: entering demo UAN + OTP 1234 redirects to /dashboard
- [ ] Dashboard shell with header, sticky bottom nav (Dashboard/Passbook/Claims/Help), and greeting
- [ ] Framer Motion installed for animations
- [ ] Inter + Noto Sans Devanagari fonts loaded via next/font
- [ ] Mobile-first responsive layout working at 375px
- [ ] Lighthouse mobile score > 80
- [ ] 'Mock data — not real EPFO' disclaimer visible on login page

## Blocked by

None — can start immediately
