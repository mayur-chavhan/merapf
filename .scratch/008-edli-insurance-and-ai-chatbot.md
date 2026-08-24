---
labels: [ready-for-agent]
---

# EDLI Insurance Page & AI Help Chatbot

## What to build

Build the EDLI insurance awareness page (₹7L coverage, nominee checker, death claim guidance) and the AI-powered help chatbot that answers EPF/EPS/EDLI questions in Hindi/English.

End-to-end behavior: User taps the EDLI card and sees their ₹7L free life insurance details, nominee status, and how to claim. User taps 'Help' and can chat with an AI assistant that answers questions like 'What's the difference between EPF and EPS?' in their selected language.

## Acceptance criteria

- [ ] EDLI page: ₹7,00,000 hero number with 'Free, No premiums, Auto-active'
- [ ] Comparison text: 'More than most term plans that charge ₹3,000-5,000/year'
- [ ] Nominee details card: name, relationship, last updated, update/add nominee buttons
- [ ] Death claim guidance: 3 claimable items (EPF balance, EDLI ₹7L, monthly pension if 10+ years)
- [ ] Required documents list for death claim
- [ ] 'Download info for family (PDF)' button — shareable with family
- [ ] AI Chatbot on /help page with OpenAI API integration (GPT-4o-mini)
- [ ] System prompt with EPFO domain knowledge from CONTEXT.md
- [ ] User context injection: pass mock profile (balance, service years) to AI
- [ ] Quick question chips: 8 common questions (How do I withdraw? What is EDLI? etc.)
- [ ] Chat responses in user's selected language (Hindi/English)
- [ ] Escalation paths: File Grievance, Find EPFO Office, Call 1800-118-005
- [ ] API route at /api/ai/chat handling chat requests with OpenAI

## Blocked by

#002 (dashboard)
