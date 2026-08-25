# Node Description Batch 1 of 6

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

- "commit:repo:local/merapf-hackathon@ac4e83fa@c9b116befac337f5e5120d63b609ea3771bdb153": "c9b116b feat(#001): project skeleton, mock login, i18n, dashboard shell" | kind=Commit | source=git | neighbors=[c3df7af docs: initial project setup — P…, layout.tsx, page.tsx, providers.tsx, feature/002-dashboard, feature/003-passbook]
- "app_providers": "providers.tsx" | kind=code-symbol | source=app/providers.tsx:L1 | neighbors=[layout.tsx, page.tsx, AuthContext, AuthContextValue, AuthProvider(), DEMO_USER]
- "check_page": "page.tsx" | kind=code-symbol | source=app/withdraw/check/page.tsx:L1 | neighbors=[providers.tsx, useAuth(), useLanguage(), ageFromDob(), buildExplanation(), fmt()]
- "lib_translations": "translations.ts" | kind=code-symbol | source=lib/translations.ts:L1 | neighbors=[providers.tsx, page.tsx, 0948853 feat(#002): dashboard with bala…, 21be9a8 feat(passbook): donut chart, st…, 4f4bed3 feat(#005-006): claim filing wi…, 564a776 feat(#008): EDLI insurance page…]
- "commit:repo:local/merapf-hackathon@ac4e83fa@99b852707453a68c26c9fa4ac8ae1aadd5a13267": "99b8527 feat(skeleton): login page, dashboard shell, bottom nav, mock auth flow" | kind=Commit | source=git | neighbors=[layout.tsx, page.tsx, providers.tsx, feature/001-project-skeleton-login, app-shell.tsx, language-toggle.tsx]
- "file_page": "page.tsx" | kind=code-symbol | source=app/claim/file/page.tsx:L1 | neighbors=[4f4bed3 feat(#005-006): claim filing wi…, f8bd780 feat(claims): 4-step filing wiz…, providers.tsx, useAuth(), useLanguage(), app-shell.tsx]
- "dashboard_page": "page.tsx" | kind=code-symbol | source=app/dashboard/page.tsx:L1 | neighbors=[0948853 feat(#002): dashboard with bala…, 5b3b2b1 polish: UI animations, glow eff…, 99b8527 feat(skeleton): login page, das…, a2cf03f feat(dashboard): balance hero, …, c30ca6d polish(ui): animated gradient l…, c9b116b feat(#001): project skeleton, m…]
- "claims_page": "page.tsx" | kind=code-symbol | source=app/claims/page.tsx:L1 | neighbors=[providers.tsx, useAuth(), useLanguage(), ActiveClaimCard(), ClaimsPage(), EmptyState()]
- "components_app_shell": "app-shell.tsx" | kind=code-symbol | source=components/app-shell.tsx:L1 | neighbors=[page.tsx, page.tsx, page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, providers.tsx]
- "hooks_use_toast": "use-toast.ts" | kind=code-symbol | source=hooks/use-toast.ts:L1 | neighbors=[page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, Action, ActionType, actionTypes]
- "calculator_page": "page.tsx" | kind=code-symbol | source=app/pension/calculator/page.tsx:L1 | neighbors=[providers.tsx, useAuth(), useLanguage(), buildInsight(), calcPension(), fmt()]
- "insurance_page": "page.tsx" | kind=code-symbol | source=app/insurance/page.tsx:L1 | neighbors=[564a776 feat(#008): EDLI insurance page…, f237d9c feat(edli-chatbot): EDLI insura…, providers.tsx, useLanguage(), app-shell.tsx, AppShell()]
- "passbook_page": "page.tsx" | kind=code-symbol | source=app/passbook/page.tsx:L1 | neighbors=[21be9a8 feat(passbook): donut chart, st…, f048df2 feat(#003): visual passbook wit…, providers.tsx, useAuth(), useLanguage(), app-shell.tsx]
- "ui_card": "card.tsx" | kind=code-symbol | source=components/ui/card.tsx:L1 | neighbors=[page.tsx, page.tsx, page.tsx, page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…]
- "app_page": "page.tsx" | kind=code-symbol | source=app/page.tsx:L1 | neighbors=[LoginPage(), providers.tsx, useAuth(), useLanguage(), language-toggle.tsx, LanguageToggle()]
- "help_page": "page.tsx" | kind=code-symbol | source=app/help/page.tsx:L1 | neighbors=[564a776 feat(#008): EDLI insurance page…, f237d9c feat(edli-chatbot): EDLI insura…, providers.tsx, useLanguage(), app-shell.tsx, AppShell()]
- "ui_button": "button.tsx" | kind=code-symbol | source=components/ui/button.tsx:L1 | neighbors=[page.tsx, page.tsx, page.tsx, page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…]
- "lib_utils": "utils.ts" | kind=code-symbol | source=lib/utils.ts:L1 | neighbors=[99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, app-shell.tsx, language-toggle.tsx, cn(), badge.tsx]
- "lib_withdrawal_rules": "withdrawal-rules.ts" | kind=code-symbol | source=lib/withdrawal-rules.ts:L1 | neighbors=[page.tsx, b493264 feat(withdrawal): eligibility c…, dea5d87 feat(#004): AI withdrawal eligi…, page.tsx, checkEligibility(), checkServiceEligibility()]
- "transfer_page": "page.tsx" | kind=code-symbol | source=app/transfer/page.tsx:L1 | neighbors=[f4cbcf0 feat(pension-transfer): pension…, ff1bf2c feat(#007): pension calculator …, providers.tsx, useAuth(), useLanguage(), app-shell.tsx]
- "ui_toast": "toast.tsx" | kind=code-symbol | source=components/ui/toast.tsx:L1 | neighbors=[99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, use-toast.ts, utils.ts, cn(), Toast]
- "app_providers_uselanguage": "useLanguage()" | kind=code-symbol | source=app/providers.tsx:L49 | neighbors=[page.tsx, providers.tsx, page.tsx, page.tsx, page.tsx, app-shell.tsx]
- "lib_utils_cn": "cn()" | kind=code-symbol | source=lib/utils.ts:L4 | neighbors=[app-shell.tsx, language-toggle.tsx, utils.ts, badge.tsx, button.tsx, card.tsx]
- "commit:repo:local/merapf-hackathon@ac4e83fa@0948853a24d6660138a6cfd5bfdae52c81e979d2": "0948853 feat(#002): dashboard with balance hero, 3-scheme cards, EDLI awareness…" | kind=Commit | source=git | neighbors=[feature/003-passbook, feature/004-withdrawal-checker, feature/005-006-claims, feature/007-pension-transfer, feature/008-edli-chatbot, main]
- "ui_toaster": "toaster.tsx" | kind=code-symbol | source=components/ui/toaster.tsx:L1 | neighbors=[layout.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, use-toast.ts, useToast(), toast.tsx]
- "app_layout": "layout.tsx" | kind=code-symbol | source=app/layout.tsx:L1 | neighbors=[inter, metadata, notoSansDevanagari, RootLayout(), viewport, providers.tsx]
- "commit:repo:local/merapf-hackathon@ac4e83fa@4f4bed331c98717a603d7fabbb20bc697018a550": "4f4bed3 feat(#005-006): claim filing wizard and status tracker" | kind=Commit | source=git | neighbors=[feature/007-pension-transfer, feature/008-edli-chatbot, main, polish/ui-animations-design, page.tsx, page.tsx]
- "commit:repo:local/merapf-hackathon@ac4e83fa@be1fc101f1d8c536b42acf4640d860dc0e3f3b10": "be1fc10 data: mock passbook and claims data files" | kind=Commit | source=git | neighbors=[feature/002-dashboard, feature/003-passbook, feature/004-withdrawal-checker, feature/005-006-claims, feature/007-pension-transfer, feature/008-edli-chatbot]
- "commit:repo:local/merapf-hackathon@ac4e83fa@c3df7af29c2eb35d76662db7d73d3c7738e5b554": "c3df7af docs: initial project setup — PRD, CLAUDE.md, spec, issues, ADR" | kind=Commit | source=git | neighbors=[feature/001-project-skeleton-login, feature/002-dashboard, feature/003-passbook, feature/004-withdrawal-checker, feature/005-006-claims, feature/007-pension-transfer]
- "commit:repo:local/merapf-hackathon@ac4e83fa@dea5d87e3ded95925b2b3858bf4cd1cc6af6b228": "dea5d87 feat(#004): AI withdrawal eligibility checker with rules engine" | kind=Commit | source=git | neighbors=[feature/005-006-claims, feature/007-pension-transfer, feature/008-edli-chatbot, main, polish/ui-animations-design, page.tsx]
- "commit:repo:local/merapf-hackathon@ac4e83fa@f048df25832763873160b0c9a635ebf15da6be8c": "f048df2 feat(#003): visual passbook with donut chart, contribution bar chart, t…" | kind=Commit | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, feature/004-withdrawal-checker, feature/005-006-claims, feature/007-pension-transfer, feature/008-edli-chatbot, main]
- "components_language_toggle": "language-toggle.tsx" | kind=code-symbol | source=components/language-toggle.tsx:L1 | neighbors=[page.tsx, 99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, app-shell.tsx, providers.tsx, useLanguage()]
- "app_providers_useauth": "useAuth()" | kind=code-symbol | source=app/providers.tsx:L115 | neighbors=[page.tsx, providers.tsx, page.tsx, page.tsx, page.tsx, app-shell.tsx]
- "branch:repo:local/merapf-hackathon@ac4e83fa#main": "main" | kind=Branch | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, 4f4bed3 feat(#005-006): claim filing wi…, 564a776 feat(#008): EDLI insurance page…, 5b3b2b1 polish: UI animations, glow eff…, be1fc10 data: mock passbook and claims …, c3df7af docs: initial project setup — P…]
- "branch:repo:local/merapf-hackathon@ac4e83fa#polish/ui-animations-design": "polish/ui-animations-design" | kind=Branch | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, 4f4bed3 feat(#005-006): claim filing wi…, 564a776 feat(#008): EDLI insurance page…, be1fc10 data: mock passbook and claims …, c30ca6d polish(ui): animated gradient l…, c3df7af docs: initial project setup — P…]
- "components_app_shell_appshell": "AppShell()" | kind=code-symbol | source=components/app-shell.tsx:L18 | neighbors=[page.tsx, page.tsx, page.tsx, app-shell.tsx, page.tsx, page.tsx]
- "ui_button_button": "Button" | kind=code-symbol | source=components/ui/button.tsx:L43 | neighbors=[page.tsx, page.tsx, page.tsx, page.tsx, page.tsx, page.tsx]
- "ui_card_card": "Card" | kind=code-symbol | source=components/ui/card.tsx:L5 | neighbors=[page.tsx, page.tsx, page.tsx, page.tsx, page.tsx, page.tsx]
- "ui_dialog": "dialog.tsx" | kind=code-symbol | source=components/ui/dialog.tsx:L1 | neighbors=[99b8527 feat(skeleton): login page, das…, c9b116b feat(#001): project skeleton, m…, utils.ts, cn(), DialogContent, DialogDescription]
- "branch:repo:local/merapf-hackathon@ac4e83fa#feature/008-edli-chatbot": "feature/008-edli-chatbot" | kind=Branch | source=git | neighbors=[0948853 feat(#002): dashboard with bala…, 4f4bed3 feat(#005-006): claim filing wi…, be1fc10 data: mock passbook and claims …, c3df7af docs: initial project setup — P…, c9b116b feat(#001): project skeleton, m…, dea5d87 feat(#004): AI withdrawal eligi…]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: /home/ghost/workspace/merapf-hackathon/.graphify/description-instructions/batch-000.json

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
