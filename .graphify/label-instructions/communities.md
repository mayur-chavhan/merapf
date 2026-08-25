# Community Labeling

Graphify is running in assistant/skill mode (no API key). You are the host
assistant (Claude Code / Codex / Gemini CLI). Read the community listing below
and write 2-5 word plain-language names for each.

## Language

Write every name in English (en). Do not switch languages.

## Communities

Community 0: useAuth(, useLanguage(, AppShell(, TranslationKey, Button, providers.tsx, AuthContext, AuthContextValue, AuthProvider(, DEMO_USER, LanguageContext, LanguageContextValue
Community 1: layout.tsx, inter, metadata, notoSansDevanagari, RootLayout(, viewport, Providers(, use-toast.ts, Action, ActionType, actionTypes, addToRemoveQueue(
Community 2: cn(, feature/001-project-skeleton-login, 99b8527 feat(skeleton): login page, dashboard shell, bottom , c9b116b feat(#001): project skeleton, mock login, i18n, dash, language-toggle.tsx, languages, utils.ts, next.config.mjs, nextConfig, postcss.config.mjs, config, badge.tsx
Community 3: feature/002-dashboard, feature/003-passbook, feature/004-withdrawal-checker, feature/005-006-claims, feature/007-pension-transfer, feature/008-edli-chatbot, main, polish/ui-animations-design, 0948853 feat(#002): dashboard with balance hero, 3-scheme ca, 21be9a8 feat(passbook): donut chart, stacked bar chart, tran, 4f4bed3 feat(#005-006): claim filing wizard and status track, 564a776 feat(#008): EDLI insurance page + AI help chatbot wi
Community 4: buildExplanation(, checkEligibility(, page.tsx, ageFromDob(, fmt(, monthsBetween(, REASON_LABEL_KEY, translateRequirementHi(, WithdrawCheckPage(, withdrawal-rules.ts, checkServiceEligibility(, FREQUENCY_NOTE
Community 5: PensionCalculatorPage(, Card, page.tsx, LoginPage(, buildInsight(, calcPension(, fmt(, yearsMonths(, LanguageToggle(, card.tsx, CardContent, CardDescription
Community 6: page.tsx, ActiveClaimCard(, ClaimsPage(, EmptyState(, Filter, fmt(, fmtDate(, PastClaimCard(, tabs.tsx, TabsContent, TabsList, TabsTrigger
Community 7: page.tsx, CATEGORIES, CATEGORY_DESC, ClaimCategory, ClaimFilePage(, ClaimFileWizard(, fmt(, formatEta(, REASON_MAP, Slider
Community 8: page.tsx, AI_ACTIONS, container, DashboardPage(, fmt(, formatShortDate(, item, QUICK_ACTIONS, TIP_KEYS
Community 9: route.ts, LANG_NAMES, POST(, staticFallback(

## Instructions

Write a single JSON object mapping each community id (as a string) to its
2-5 word name to: /home/ghost/workspace/merapf-hackathon/.graphify/label-instructions/communities.json

Example:
```json
{
  "0": "Authentication Flow",
  "1": "Authentication Flow",
  "2": "Authentication Flow"
}
```

Then re-run `graphify update` (or `graphify label`) to ingest the names.
