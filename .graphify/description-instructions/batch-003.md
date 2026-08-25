# Node Description Batch 4 of 6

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

- "ui_tabs_tabslist": "TabsList" | kind=code-symbol | source=components/ui/tabs.tsx:L10 | neighbors=[page.tsx, tabs.tsx]
- "ui_tabs_tabstrigger": "TabsTrigger" | kind=code-symbol | source=components/ui/tabs.tsx:L25 | neighbors=[page.tsx, tabs.tsx]
- "ui_toast_toast": "Toast" | kind=code-symbol | source=components/ui/toast.tsx:L43 | neighbors=[toast.tsx, toaster.tsx]
- "ui_toast_toastactionelement": "ToastActionElement" | kind=code-symbol | source=components/ui/toast.tsx:L117 | neighbors=[use-toast.ts, toast.tsx]
- "ui_toast_toastclose": "ToastClose" | kind=code-symbol | source=components/ui/toast.tsx:L73 | neighbors=[toast.tsx, toaster.tsx]
- "ui_toast_toastdescription": "ToastDescription" | kind=code-symbol | source=components/ui/toast.tsx:L103 | neighbors=[toast.tsx, toaster.tsx]
- "ui_toast_toastprops": "ToastProps" | kind=code-symbol | source=components/ui/toast.tsx:L115 | neighbors=[use-toast.ts, toast.tsx]
- "ui_toast_toasttitle": "ToastTitle" | kind=code-symbol | source=components/ui/toast.tsx:L91 | neighbors=[toast.tsx, toaster.tsx]
- "ui_toast_toastviewport": "ToastViewport" | kind=code-symbol | source=components/ui/toast.tsx:L12 | neighbors=[toast.tsx, toaster.tsx]
- "ui_toaster_toaster": "Toaster()" | kind=code-symbol | source=components/ui/toaster.tsx:L13 | neighbors=[layout.tsx, toaster.tsx]
- "app_layout_inter": "inter" | kind=code-symbol | source=app/layout.tsx:L7 | neighbors=[layout.tsx]
- "app_layout_metadata": "metadata" | kind=code-symbol | source=app/layout.tsx:L19 | neighbors=[layout.tsx]
- "app_layout_notosansdevanagari": "notoSansDevanagari" | kind=code-symbol | source=app/layout.tsx:L13 | neighbors=[layout.tsx]
- "app_layout_rootlayout": "RootLayout()" | kind=code-symbol | source=app/layout.tsx:L31 | neighbors=[layout.tsx]
- "app_layout_viewport": "viewport" | kind=code-symbol | source=app/layout.tsx:L25 | neighbors=[layout.tsx]
- "app_page_loginpage": "LoginPage()" | kind=code-symbol | source=app/page.tsx:L13 | neighbors=[page.tsx]
- "app_providers_authcontext": "AuthContext" | kind=code-symbol | source=app/providers.tsx:L79 | neighbors=[providers.tsx]
- "app_providers_authcontextvalue": "AuthContextValue" | kind=code-symbol | source=app/providers.tsx:L71 | neighbors=[providers.tsx]
- "app_providers_authprovider": "AuthProvider()" | kind=code-symbol | source=app/providers.tsx:L81 | neighbors=[providers.tsx]
- "app_providers_demo_user": "DEMO_USER" | kind=code-symbol | source=app/providers.tsx:L63 | neighbors=[providers.tsx]
- "app_providers_languagecontext": "LanguageContext" | kind=code-symbol | source=app/providers.tsx:L25 | neighbors=[providers.tsx]
- "app_providers_languagecontextvalue": "LanguageContextValue" | kind=code-symbol | source=app/providers.tsx:L19 | neighbors=[providers.tsx]
- "app_providers_languageprovider": "LanguageProvider()" | kind=code-symbol | source=app/providers.tsx:L27 | neighbors=[providers.tsx]
- "app_providers_mockuser": "MockUser" | kind=code-symbol | source=app/providers.tsx:L57 | neighbors=[providers.tsx]
- "chat_route_lang_names": "LANG_NAMES" | kind=code-symbol | source=app/api/ai/chat/route.ts:L17 | neighbors=[route.ts]
- "check_page_agefromdob": "ageFromDob()" | kind=code-symbol | source=app/withdraw/check/page.tsx:L36 | neighbors=[page.tsx]
- "check_page_monthsbetween": "monthsBetween()" | kind=code-symbol | source=app/withdraw/check/page.tsx:L32 | neighbors=[page.tsx]
- "check_page_reason_label_key": "REASON_LABEL_KEY" | kind=code-symbol | source=app/withdraw/check/page.tsx:L20 | neighbors=[page.tsx]
- "claims_page_claimspage": "ClaimsPage()" | kind=code-symbol | source=app/claims/page.tsx:L121 | neighbors=[page.tsx]
- "claims_page_emptystate": "EmptyState()" | kind=code-symbol | source=app/claims/page.tsx:L108 | neighbors=[page.tsx]
- "claims_page_filter": "Filter" | kind=code-symbol | source=app/claims/page.tsx:L17 | neighbors=[page.tsx]
- "components_app_shell_nav_items": "NAV_ITEMS" | kind=code-symbol | source=components/app-shell.tsx:L11 | neighbors=[app-shell.tsx]
- "dashboard_page_ai_actions": "AI_ACTIONS" | kind=code-symbol | source=app/dashboard/page.tsx:L46 | neighbors=[page.tsx]
- "dashboard_page_container": "container" | kind=code-symbol | source=app/dashboard/page.tsx:L37 | neighbors=[page.tsx]
- "dashboard_page_item": "item" | kind=code-symbol | source=app/dashboard/page.tsx:L41 | neighbors=[page.tsx]
- "dashboard_page_quick_actions": "QUICK_ACTIONS" | kind=code-symbol | source=app/dashboard/page.tsx:L54 | neighbors=[page.tsx]
- "dashboard_page_tip_keys": "TIP_KEYS" | kind=code-symbol | source=app/dashboard/page.tsx:L63 | neighbors=[page.tsx]
- "file_page_categories": "CATEGORIES" | kind=code-symbol | source=app/claim/file/page.tsx:L26 | neighbors=[page.tsx]
- "file_page_category_desc": "CATEGORY_DESC" | kind=code-symbol | source=app/claim/file/page.tsx:L28 | neighbors=[page.tsx]
- "file_page_claimcategory": "ClaimCategory" | kind=code-symbol | source=app/claim/file/page.tsx:L24 | neighbors=[page.tsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: /home/ghost/workspace/merapf-hackathon/.graphify/description-instructions/batch-003.json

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
