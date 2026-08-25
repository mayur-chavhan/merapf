# Node Description Batch 2 of 6

Graphify is running in assistant/skill mode (no API key). You are the host
assistant (Claude Code / Codex / Gemini CLI). Read the prompt below and write
your JSON answer to the answer file.

## Prompt

You are documenting nodes in a knowledge graph.
For each entry below, write ONE concise factual plain-language sentence
describing what it is or does. Use only the provided context.
For a code symbol (kind=code-symbol — a function, class, or constant),
describe what the function/symbol does based on its name, source location
and neighbors — e.g. "Resolves the configured ontology profile from graphify.yaml.".
For an entity node (any other kind — e.g. a person, place, event, object),
describe what the entity is and its role, grounded in its type, its
relations (neighbors) and the provided citations/evidence — e.g.
"Lady Carfax, a wealthy heiress who disappears en route to Lausanne.".
Ground entity descriptions in the citations/evidence when present; do not
speculate beyond the context, so a node with no supporting context may be
left out of the reply.
LANGUAGE: each entry has a `lang=` marker giving the language of its source.
Write that entry's description in EXACTLY that language. Do not translate to
a single common language — match each node's source language individually.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "commit:repo:local/merapf-hackathon@ac4e83fa@564a776627ef45137ca86b5d260615830d96e655": "564a776 feat(#008): EDLI insurance page + AI help chatbot with OpenAI" | kind=Commit | source=git | neighbors=[main, polish/ui-animations-design, route.ts, 5b3b2b1 polish: UI animations, glow eff…, c30ca6d polish(ui): animated gradient l…, page.tsx] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@ff1bf2ce47eafec8ca6f8dd13a28fde51550ff94": "ff1bf2c feat(#007): pension calculator with interactive sliders + PF transfer w…" | kind=Commit | source=git | neighbors=[4f4bed3 feat(#005-006): claim filing wi…, feature/008-edli-chatbot, main, polish/ui-animations-design, page.tsx, 564a776 feat(#008): EDLI insurance page…] | lang=en
- "ui_badge": "badge.tsx" | kind=code-symbol | source=components/ui/badge.tsx:L1 | neighbors=[99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, page.tsx, page.tsx, utils.ts, cn()] | lang=en
- "branch:repo:local/merapf-hackathon@ac4e83fa#feature/007-pension-transfer": "feature/007-pension-transfer" | kind=Branch | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, 4f4bed3 feat(#005-006): claim filing wi…, be1fc10 data: mock passbook and claims …, c3df7af docs: initial project setup — P…, c9b116b feat(#001): project skeleton, m…, dea5d87 feat(#004): AI withdrawal eligi…] | lang=en
- "ui_tabs": "tabs.tsx" | kind=code-symbol | source=components/ui/tabs.tsx:L1 | neighbors=[page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, utils.ts, cn(), TabsContent] | lang=en
- "branch:repo:local/merapf-hackathon@ac4e83fa#feature/005-006-claims": "feature/005-006-claims" | kind=Branch | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, be1fc10 data: mock passbook and claims …, c3df7af docs: initial project setup — P…, c9b116b feat(#001): project skeleton, m…, dea5d87 feat(#004): AI withdrawal eligi…, f048df2 feat(#003): visual passbook wit…] | lang=en
- "lib_translations_translationkey": "TranslationKey" | kind=code-symbol | source=lib/translations.ts:L1097 | neighbors=[providers.tsx, page.tsx, app-shell.tsx, page.tsx, page.tsx, page.tsx] | lang=en
- "ui_input": "input.tsx" | kind=code-symbol | source=components/ui/input.tsx:L1 | neighbors=[page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, page.tsx, utils.ts, cn()] | lang=en
- "ui_slider": "slider.tsx" | kind=code-symbol | source=components/ui/slider.tsx:L1 | neighbors=[page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, page.tsx, utils.ts, cn()] | lang=en
- "branch:repo:local/merapf-hackathon@ac4e83fa#feature/004-withdrawal-checker": "feature/004-withdrawal-checker" | kind=Branch | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, b493264 feat(withdrawal): eligibility c…, be1fc10 data: mock passbook and claims …, c3df7af docs: initial project setup — P…, c9b116b feat(#001): project skeleton, m…, f048df2 feat(#003): visual passbook wit…] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@f237d9c88db59b8159fdc65658e022bb7ff44f56": "f237d9c feat(edli-chatbot): EDLI insurance page + AI help chatbot with OpenAI A…" | kind=Commit | source=git | neighbors=[feature/008-edli-chatbot, route.ts, page.tsx, page.tsx, translations.ts, ff1bf2c feat(#007): pension calculator …] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@f8bd7807a605039688ac145037153bbc8c1f145a": "f8bd780 feat(claims): 4-step filing wizard with KYC verification + status track…" | kind=Commit | source=git | neighbors=[dea5d87 feat(#004): AI withdrawal eligi…, feature/005-006-claims, page.tsx, page.tsx, page.tsx, translations.ts] | lang=en
- "ui_progress": "progress.tsx" | kind=code-symbol | source=components/ui/progress.tsx:L1 | neighbors=[page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, utils.ts, cn(), Progress] | lang=en
- "branch:repo:local/merapf-hackathon@ac4e83fa#feature/003-passbook": "feature/003-passbook" | kind=Branch | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, 21be9a8 feat(passbook): donut chart, st…, be1fc10 data: mock passbook and claims …, c3df7af docs: initial project setup — P…, c9b116b feat(#001): project skeleton, m…] | lang=en
- "calculator_page_pensioncalculatorpage": "PensionCalculatorPage()" | kind=code-symbol | source=app/pension/calculator/page.tsx:L49 | neighbors=[page.tsx, buildInsight(), calcPension(), fmt(), yearsMonths()] | lang=en
- "chat_route": "route.ts" | kind=code-symbol | source=app/api/ai/chat/route.ts:L1 | neighbors=[LANG_NAMES, POST(), staticFallback(), 564a776 feat(#008): EDLI insurance page…, f237d9c feat(edli-chatbot): EDLI insura…] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@5b3b2b10a9ddbc01b201ad7f9236bbd5b0817c30": "5b3b2b1 polish: UI animations, glow effects, gradient backgrounds, nav active s…" | kind=Commit | source=git | neighbors=[564a776 feat(#008): EDLI insurance page…, page.tsx, main, page.tsx, tailwind.config.ts] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@b4932649a26d29324d0cca3bd6b8952782521e93": "b493264 feat(withdrawal): eligibility checker with rules engine, 3-question qui…" | kind=Commit | source=git | neighbors=[feature/004-withdrawal-checker, page.tsx, translations.ts, withdrawal-rules.ts, f048df2 feat(#003): visual passbook wit…] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@c30ca6d9cc3a8f31cf36c913573cd81217d6bfd2": "c30ca6d polish(ui): animated gradient login, glow shadows, nav active states, k…" | kind=Commit | source=git | neighbors=[564a776 feat(#008): EDLI insurance page…, page.tsx, polish/ui-animations-design, page.tsx, tailwind.config.ts] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@f4cbcf0171ebc9c6a866f9287166847a074a79f1": "f4cbcf0 feat(pension-transfer): pension calculator with sliders + PF transfer w…" | kind=Commit | source=git | neighbors=[4f4bed3 feat(#005-006): claim filing wi…, feature/007-pension-transfer, page.tsx, translations.ts, page.tsx] | lang=en
- "lib_withdrawal_rules_checkeligibility": "checkEligibility()" | kind=code-symbol | source=lib/withdrawal-rules.ts:L128 | neighbors=[page.tsx, withdrawal-rules.ts, checkServiceEligibility(), rawMaxAmount(), selfCheck()] | lang=en
- "tailwind_config": "tailwind.config.ts" | kind=code-symbol | source=tailwind.config.ts:L1 | neighbors=[5b3b2b1 polish: UI animations, glow eff…, 99b8527 feat(skeleton): login page, das…, c30ca6d polish(ui): animated gradient l…, c9b116b feat(#001): project skeleton, m…, config] | lang=en
- "ui_separator": "separator.tsx" | kind=code-symbol | source=components/ui/separator.tsx:L1 | neighbors=[99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, utils.ts, cn(), Separator] | lang=en
- "branch:repo:local/merapf-hackathon@ac4e83fa#feature/002-dashboard": "feature/002-dashboard" | kind=Branch | source=git | neighbors=[a2cf03f feat(dashboard): balance hero, …, be1fc10 data: mock passbook and claims …, c3df7af docs: initial project setup — P…, c9b116b feat(#001): project skeleton, m…] | lang=en
- "check_page_buildexplanation": "buildExplanation()" | kind=code-symbol | source=app/withdraw/check/page.tsx:L46 | neighbors=[page.tsx, fmt(), translateRequirementHi(), WithdrawCheckPage()] | lang=en
- "commit:repo:local/merapf-hackathon@ac4e83fa@21be9a848286e9768af7cd559210005988ef52f3": "21be9a8 feat(passbook): donut chart, stacked bar chart, transaction list, AI in…" | kind=Commit | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, feature/003-passbook, translations.ts, page.tsx] | lang=pt
- "commit:repo:local/merapf-hackathon@ac4e83fa@a2cf03f7e838d6bc73f998e91138923486db8b2c": "a2cf03f feat(dashboard): balance hero, 3-scheme cards, EDLI awareness, AI assis…" | kind=Commit | source=git | neighbors=[feature/002-dashboard, page.tsx, translations.ts, be1fc10 data: mock passbook and claims …] | lang=pt
- "hooks_use_toast_usetoast": "useToast()" | kind=code-symbol | source=hooks/use-toast.ts:L174 | neighbors=[page.tsx, use-toast.ts, page.tsx, toaster.tsx] | lang=en
- "ui_badge_badge": "Badge()" | kind=code-symbol | source=components/ui/badge.tsx:L30 | neighbors=[page.tsx, page.tsx, badge.tsx, badgeVariants] | lang=en
- "calculator_page_buildinsight": "buildInsight()" | kind=code-symbol | source=app/pension/calculator/page.tsx:L32 | neighbors=[page.tsx, fmt(), PensionCalculatorPage()] | lang=en
- "calculator_page_fmt": "fmt()" | kind=code-symbol | source=app/pension/calculator/page.tsx:L19 | neighbors=[page.tsx, buildInsight(), PensionCalculatorPage()] | lang=en
- "check_page_fmt": "fmt()" | kind=code-symbol | source=app/withdraw/check/page.tsx:L18 | neighbors=[page.tsx, buildExplanation(), WithdrawCheckPage()] | lang=en
- "check_page_withdrawcheckpage": "WithdrawCheckPage()" | kind=code-symbol | source=app/withdraw/check/page.tsx:L84 | neighbors=[page.tsx, buildExplanation(), fmt()] | lang=en
- "claims_page_activeclaimcard": "ActiveClaimCard()" | kind=code-symbol | source=app/claims/page.tsx:L19 | neighbors=[page.tsx, fmt(), fmtDate()] | lang=en
- "claims_page_fmt": "fmt()" | kind=code-symbol | source=app/claims/page.tsx:L14 | neighbors=[page.tsx, ActiveClaimCard(), PastClaimCard()] | lang=en
- "claims_page_fmtdate": "fmtDate()" | kind=code-symbol | source=app/claims/page.tsx:L15 | neighbors=[page.tsx, ActiveClaimCard(), PastClaimCard()] | lang=en
- "claims_page_pastclaimcard": "PastClaimCard()" | kind=code-symbol | source=app/claims/page.tsx:L85 | neighbors=[page.tsx, fmt(), fmtDate()] | lang=en
- "components_language_toggle_languagetoggle": "LanguageToggle()" | kind=code-symbol | source=components/language-toggle.tsx:L7 | neighbors=[page.tsx, app-shell.tsx, language-toggle.tsx] | lang=en
- "dashboard_page_dashboardpage": "DashboardPage()" | kind=code-symbol | source=app/dashboard/page.tsx:L70 | neighbors=[page.tsx, fmt(), formatShortDate()] | lang=en
- "file_page_claimfilewizard": "ClaimFileWizard()" | kind=code-symbol | source=app/claim/file/page.tsx:L52 | neighbors=[page.tsx, fmt(), formatEta()] | lang=en

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: /home/ghost/workspace/merapf-hackathon/.graphify/description-instructions/batch-001.json

Keep each description factual and concise (one sentence). No markdown, no prose
outside the JSON object. It is acceptable to omit a node if context is
insufficient — but include every node you can ground confidently.

Example answer format:
```json
{
  "node_id_1": "Resolves the configured ontology profile from graphify.yaml.",
  "node_id_2": "Colonel James Barclay, an antagonist in The Crooked Man."
}
```
