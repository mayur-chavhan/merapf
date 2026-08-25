# Graph Report - .  (2026-08-25)

## Corpus Check
- Corpus is ~31,310 words - fits in a single context window. You may not need a graph.

## Summary
- 217 nodes · 588 edges · 9 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 149 · MODIFIES: 129 · imports: 99 · ON_BRANCH: 80 · imports_from: 77 · calls: 30 · PARENT_OF: 24


## Input Scope
- Requested: auto
- Resolved: committed (source: default-auto)
- Included files: 50 · Candidates: 66
- Excluded: 0 untracked · 32446 ignored · 0 sensitive · 0 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.

## Graph Freshness
- Built from Git commit: `48c516e`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 13 edges
2. `cn()` - 13 edges
3. `useAuth()` - 10 edges
4. `AppShell()` - 10 edges
5. `Button` - 10 edges
6. `Card` - 10 edges
7. `TranslationKey` - 7 edges
8. `checkEligibility()` - 5 edges
9. `PensionCalculatorPage()` - 5 edges
10. `buildExplanation()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `3c67c9d polish(ui): Lucide icons replace all emojis, sidebar nav, bottom sheet, 8-language dropdown` --PARENT_OF--> `6c83912 polish(ui): AI assistant redesign, color gradients, contrast fix, micro-interactions`  [EXTRACTED]
  git → git  _Bridges community 3 → community 2_
- `99b8527 feat(skeleton): login page, dashboard shell, bottom nav, mock auth flow` --ON_BRANCH--> `feature/001-project-skeleton-login`  [EXTRACTED]
  git → git  _Bridges community 1 → community 3_

## Communities

### Community 0 - "Community 0"
Cohesion: 0.08
Nodes (38): useAuth(), useLanguage(), buildInsight(), calcPension(), fmt(), PensionCalculatorPage(), yearsMonths(), AppShell() (+30 more)

### Community 1 - "Community 1"
Cohesion: 0.10
Nodes (23): 99b8527 feat(skeleton): login page, dashboard shell, bottom nav, mock auth flow, c9b116b feat(#001): project skeleton, mock login, i18n, dashboard shell, LanguageToggle(), languages, cn(), nextConfig, config, Badge() (+15 more)

### Community 2 - "Community 2"
Cohesion: 0.09
Nodes (26): buildExplanation(), fmt(), REASON_LABEL_KEY, translateRequirementHi(), WithdrawCheckPage(), 48c516e Revert "spec: UI redesign spec — icons, nav, language, AI assistant, color, polish", 6c83912 polish(ui): AI assistant redesign, color gradients, contrast fix, micro-interactions, 90244e7 Revert "polish: complete UI redesign — icons, sidebar nav, language dropdown, AI assistant, colors, micro-interactions" (+18 more)

### Community 3 - "Community 3"
Cohesion: 0.21
Nodes (30): feature/001-project-skeleton-login, feature/002-dashboard, feature/003-passbook, feature/004-withdrawal-checker, feature/005-006-claims, feature/007-pension-transfer, feature/008-edli-chatbot, main (+22 more)

### Community 4 - "Community 4"
Cohesion: 0.12
Nodes (23): Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId(), listeners, memoryState (+15 more)

### Community 5 - "Community 5"
Cohesion: 0.11
Nodes (14): inter, metadata, notoSansDevanagari, viewport, AuthContext, AuthContextValue, DEMO_USER, LanguageContext (+6 more)

### Community 6 - "Community 6"
Cohesion: 0.27
Nodes (8): ActiveClaimCard(), Filter, fmt(), fmtDate(), PastClaimCard(), TabsContent, TabsList, TabsTrigger

### Community 7 - "Community 7"
Cohesion: 0.29
Nodes (6): BarTooltipProps, COLORS, container, fmt(), item, PassbookPage()

### Community 8 - "Community 8"
Cohesion: 0.67
Nodes (3): LANG_NAMES, POST(), staticFallback()

## Knowledge Gaps
- **66 isolated node(s):** `container`, `item`, `AI_ACTIONS`, `QUICK_ACTIONS`, `TIP_KEYS` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLanguage()` connect `Community 0` to `Community 1`, `Community 5`, `Community 2`, `Community 6`, `Community 7`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `AppShell()` connect `Community 0` to `Community 2`, `Community 6`, `Community 7`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Why does `cn()` connect `Community 1` to `Community 0`, `Community 6`, `Community 4`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `container`, `item`, `AI_ACTIONS` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.08080808080808081 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.10256410256410256 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.0928030303030303 - nodes in this community are weakly interconnected._