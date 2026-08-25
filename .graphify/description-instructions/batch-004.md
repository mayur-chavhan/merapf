# Node Description Batch 5 of 6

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
Write every description in English (en). Do not switch languages.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "file_page_claimfilepage": "ClaimFilePage()" | kind=code-symbol | source=app/claim/file/page.tsx:L412 | neighbors=[page.tsx]
- "file_page_reason_map": "REASON_MAP" | kind=code-symbol | source=app/claim/file/page.tsx:L36 | neighbors=[page.tsx]
- "help_page_escalations": "ESCALATIONS" | kind=code-symbol | source=app/help/page.tsx:L29 | neighbors=[page.tsx]
- "help_page_helppage": "HelpPage()" | kind=code-symbol | source=app/help/page.tsx:L61 | neighbors=[page.tsx]
- "help_page_message": "Message" | kind=code-symbol | source=app/help/page.tsx:L13 | neighbors=[page.tsx]
- "help_page_quick_questions": "QUICK_QUESTIONS" | kind=code-symbol | source=app/help/page.tsx:L18 | neighbors=[page.tsx]
- "help_page_usercontext": "userContext" | kind=code-symbol | source=app/help/page.tsx:L50 | neighbors=[page.tsx]
- "hooks_use_toast_action": "Action" | kind=code-symbol | source=hooks/use-toast.ts:L37 | neighbors=[use-toast.ts]
- "hooks_use_toast_actiontype": "ActionType" | kind=code-symbol | source=hooks/use-toast.ts:L35 | neighbors=[use-toast.ts]
- "hooks_use_toast_actiontypes": "actionTypes" | kind=code-symbol | source=hooks/use-toast.ts:L21 | neighbors=[use-toast.ts]
- "hooks_use_toast_listeners": "listeners" | kind=code-symbol | source=hooks/use-toast.ts:L132 | neighbors=[use-toast.ts]
- "hooks_use_toast_memorystate": "memoryState" | kind=code-symbol | source=hooks/use-toast.ts:L134 | neighbors=[use-toast.ts]
- "hooks_use_toast_state": "State" | kind=code-symbol | source=hooks/use-toast.ts:L55 | neighbors=[use-toast.ts]
- "hooks_use_toast_toastertoast": "ToasterToast" | kind=code-symbol | source=hooks/use-toast.ts:L14 | neighbors=[use-toast.ts]
- "hooks_use_toast_toasttimeouts": "toastTimeouts" | kind=code-symbol | source=hooks/use-toast.ts:L59 | neighbors=[use-toast.ts]
- "insurance_page_claim_items": "CLAIM_ITEMS" | kind=code-symbol | source=app/insurance/page.tsx:L24 | neighbors=[page.tsx]
- "insurance_page_container": "container" | kind=code-symbol | source=app/insurance/page.tsx:L15 | neighbors=[page.tsx]
- "insurance_page_documents": "DOCUMENTS" | kind=code-symbol | source=app/insurance/page.tsx:L42 | neighbors=[page.tsx]
- "insurance_page_item": "item" | kind=code-symbol | source=app/insurance/page.tsx:L19 | neighbors=[page.tsx]
- "lib_translations_translations": "translations" | kind=code-symbol | source=lib/translations.ts:L9 | neighbors=[translations.ts]
- "lib_withdrawal_rules_frequency_note": "FREQUENCY_NOTE" | kind=code-symbol | source=lib/withdrawal-rules.ts:L70 | neighbors=[withdrawal-rules.ts]
- "lib_withdrawal_rules_min_service_months": "MIN_SERVICE_MONTHS" | kind=code-symbol | source=lib/withdrawal-rules.ts:L62 | neighbors=[withdrawal-rules.ts]
- "lib_withdrawal_rules_partial_reasons": "PARTIAL_REASONS" | kind=code-symbol | source=lib/withdrawal-rules.ts:L53 | neighbors=[withdrawal-rules.ts]
- "lib_withdrawal_rules_withdrawalinput": "WithdrawalInput" | kind=code-symbol | source=lib/withdrawal-rules.ts:L26 | neighbors=[withdrawal-rules.ts]
- "next_config_nextconfig": "nextConfig" | kind=code-symbol | source=next.config.mjs:L2 | neighbors=[next.config.mjs]
- "passbook_page_bartooltip": "BarTooltip()" | kind=code-symbol | source=app/passbook/page.tsx:L52 | neighbors=[page.tsx]
- "passbook_page_bartooltipprops": "BarTooltipProps" | kind=code-symbol | source=app/passbook/page.tsx:L46 | neighbors=[page.tsx]
- "passbook_page_colors": "COLORS" | kind=code-symbol | source=app/passbook/page.tsx:L27 | neighbors=[page.tsx]
- "passbook_page_container": "container" | kind=code-symbol | source=app/passbook/page.tsx:L37 | neighbors=[page.tsx]
- "passbook_page_item": "item" | kind=code-symbol | source=app/passbook/page.tsx:L41 | neighbors=[page.tsx]
- "postcss_config_config": "config" | kind=code-symbol | source=postcss.config.mjs:L2 | neighbors=[postcss.config.mjs]
- "tailwind_config_config": "config" | kind=code-symbol | source=tailwind.config.ts:L3 | neighbors=[tailwind.config.ts]
- "transfer_page_benefit_keys": "BENEFIT_KEYS" | kind=code-symbol | source=app/transfer/page.tsx:L19 | neighbors=[page.tsx]
- "ui_badge_badgeprops": "BadgeProps" | kind=code-symbol | source=components/ui/badge.tsx:L26 | neighbors=[badge.tsx]
- "ui_button_buttonprops": "ButtonProps" | kind=code-symbol | source=components/ui/button.tsx:L37 | neighbors=[button.tsx]
- "ui_button_buttonvariants": "buttonVariants" | kind=code-symbol | source=components/ui/button.tsx:L7 | neighbors=[button.tsx]
- "ui_card_carddescription": "CardDescription" | kind=code-symbol | source=components/ui/card.tsx:L44 | neighbors=[card.tsx]
- "ui_card_cardfooter": "CardFooter" | kind=code-symbol | source=components/ui/card.tsx:L64 | neighbors=[card.tsx]
- "ui_card_cardheader": "CardHeader" | kind=code-symbol | source=components/ui/card.tsx:L20 | neighbors=[card.tsx]
- "ui_card_cardtitle": "CardTitle" | kind=code-symbol | source=components/ui/card.tsx:L32 | neighbors=[card.tsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: /home/ghost/workspace/merapf-hackathon/.graphify/description-instructions/batch-004.json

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
