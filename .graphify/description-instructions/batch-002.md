# Node Description Batch 3 of 6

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
Write every description in English (en). Do not switch languages.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "hooks_use_toast_dispatch": "dispatch()" | kind=code-symbol | source=hooks/use-toast.ts:L136 | neighbors=[use-toast.ts, reducer(), Toast]
- "hooks_use_toast_reducer": "reducer()" | kind=code-symbol | source=hooks/use-toast.ts:L77 | neighbors=[use-toast.ts, dispatch(), addToRemoveQueue()]
- "hooks_use_toast_toast": "Toast" | kind=code-symbol | source=hooks/use-toast.ts:L143 | neighbors=[use-toast.ts, dispatch(), genId()]
- "lib_withdrawal_rules_withdrawalreason": "WithdrawalReason" | kind=code-symbol | source=lib/withdrawal-rules.ts:L3 | neighbors=[page.tsx, page.tsx, withdrawal-rules.ts]
- "next_config": "next.config.mjs" | kind=code-symbol | source=next.config.mjs:L1 | neighbors=[99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, nextConfig]
- "postcss_config": "postcss.config.mjs" | kind=code-symbol | source=postcss.config.mjs:L1 | neighbors=[99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, config]
- "transfer_page_transferpage": "TransferPage()" | kind=code-symbol | source=app/transfer/page.tsx:L21 | neighbors=[page.tsx, fmt(), yearsMonths()]
- "ui_input_input": "Input" | kind=code-symbol | source=components/ui/input.tsx:L5 | neighbors=[page.tsx, page.tsx, input.tsx]
- "ui_slider_slider": "Slider" | kind=code-symbol | source=components/ui/slider.tsx:L8 | neighbors=[page.tsx, page.tsx, slider.tsx]
- "app_providers_providers": "Providers()" | kind=code-symbol | source=app/providers.tsx:L123 | neighbors=[layout.tsx, providers.tsx]
- "branch:repo:local/merapf-hackathon@ac4e83fa#feature/001-project-skeleton-login": "feature/001-project-skeleton-login" | kind=Branch | source=git | neighbors=[99b8527 feat(skeleton): login page, das…, c3df7af docs: initial project setup — P…]
- "calculator_page_calcpension": "calcPension()" | kind=code-symbol | source=app/pension/calculator/page.tsx:L27 | neighbors=[page.tsx, PensionCalculatorPage()]
- "calculator_page_yearsmonths": "yearsMonths()" | kind=code-symbol | source=app/pension/calculator/page.tsx:L21 | neighbors=[page.tsx, PensionCalculatorPage()]
- "chat_route_post": "POST()" | kind=code-symbol | source=app/api/ai/chat/route.ts:L46 | neighbors=[route.ts, staticFallback()]
- "chat_route_staticfallback": "staticFallback()" | kind=code-symbol | source=app/api/ai/chat/route.ts:L23 | neighbors=[route.ts, POST()]
- "check_page_translaterequirementhi": "translateRequirementHi()" | kind=code-symbol | source=app/withdraw/check/page.tsx:L76 | neighbors=[page.tsx, buildExplanation()]
- "dashboard_page_fmt": "fmt()" | kind=code-symbol | source=app/dashboard/page.tsx:L35 | neighbors=[page.tsx, DashboardPage()]
- "dashboard_page_formatshortdate": "formatShortDate()" | kind=code-symbol | source=app/dashboard/page.tsx:L66 | neighbors=[page.tsx, DashboardPage()]
- "file_page_fmt": "fmt()" | kind=code-symbol | source=app/claim/file/page.tsx:L19 | neighbors=[page.tsx, ClaimFileWizard()]
- "file_page_formateta": "formatEta()" | kind=code-symbol | source=app/claim/file/page.tsx:L48 | neighbors=[page.tsx, ClaimFileWizard()]
- "hooks_use_toast_addtoremovequeue": "addToRemoveQueue()" | kind=code-symbol | source=hooks/use-toast.ts:L61 | neighbors=[use-toast.ts, reducer()]
- "hooks_use_toast_genid": "genId()" | kind=code-symbol | source=hooks/use-toast.ts:L30 | neighbors=[use-toast.ts, Toast]
- "insurance_page_fmt": "fmt()" | kind=code-symbol | source=app/insurance/page.tsx:L13 | neighbors=[page.tsx, InsurancePage()]
- "insurance_page_insurancepage": "InsurancePage()" | kind=code-symbol | source=app/insurance/page.tsx:L51 | neighbors=[page.tsx, fmt()]
- "lib_translations_lang": "Lang" | kind=code-symbol | source=lib/translations.ts:L1 | neighbors=[providers.tsx, translations.ts]
- "lib_translations_languages": "languages" | kind=code-symbol | source=lib/translations.ts:L3 | neighbors=[language-toggle.tsx, translations.ts]
- "lib_translations_translate": "translate()" | kind=code-symbol | source=lib/translations.ts:L1099 | neighbors=[providers.tsx, translations.ts]
- "lib_withdrawal_rules_checkserviceeligibility": "checkServiceEligibility()" | kind=code-symbol | source=lib/withdrawal-rules.ts:L100 | neighbors=[withdrawal-rules.ts, checkEligibility()]
- "lib_withdrawal_rules_rawmaxamount": "rawMaxAmount()" | kind=code-symbol | source=lib/withdrawal-rules.ts:L77 | neighbors=[withdrawal-rules.ts, checkEligibility()]
- "lib_withdrawal_rules_reason_meta": "REASON_META" | kind=code-symbol | source=lib/withdrawal-rules.ts:L14 | neighbors=[page.tsx, withdrawal-rules.ts]
- "lib_withdrawal_rules_selfcheck": "selfCheck()" | kind=code-symbol | source=lib/withdrawal-rules.ts:L161 | neighbors=[withdrawal-rules.ts, checkEligibility()]
- "lib_withdrawal_rules_withdrawalresult": "WithdrawalResult" | kind=code-symbol | source=lib/withdrawal-rules.ts:L38 | neighbors=[page.tsx, withdrawal-rules.ts]
- "passbook_page_fmt": "fmt()" | kind=code-symbol | source=app/passbook/page.tsx:L35 | neighbors=[page.tsx, PassbookPage()]
- "passbook_page_passbookpage": "PassbookPage()" | kind=code-symbol | source=app/passbook/page.tsx:L67 | neighbors=[page.tsx, fmt()]
- "transfer_page_fmt": "fmt()" | kind=code-symbol | source=app/transfer/page.tsx:L15 | neighbors=[page.tsx, TransferPage()]
- "transfer_page_yearsmonths": "yearsMonths()" | kind=code-symbol | source=app/transfer/page.tsx:L188 | neighbors=[page.tsx, TransferPage()]
- "ui_badge_badgevariants": "badgeVariants" | kind=code-symbol | source=components/ui/badge.tsx:L6 | neighbors=[badge.tsx, Badge()]
- "ui_card_cardcontent": "CardContent" | kind=code-symbol | source=components/ui/card.tsx:L56 | neighbors=[page.tsx, card.tsx]
- "ui_progress_progress": "Progress" | kind=code-symbol | source=components/ui/progress.tsx:L8 | neighbors=[page.tsx, progress.tsx]
- "ui_tabs_tabscontent": "TabsContent" | kind=code-symbol | source=components/ui/tabs.tsx:L40 | neighbors=[page.tsx, tabs.tsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: /home/ghost/workspace/merapf-hackathon/.graphify/description-instructions/batch-002.json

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
