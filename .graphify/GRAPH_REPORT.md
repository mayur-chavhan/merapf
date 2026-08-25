# Graph Report - .  (2026-08-25)

## Corpus Check
- Corpus is ~32,381 words - fits in a single context window. You may not need a graph.

## Summary
- 212 nodes · 537 edges · 10 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 149 · imports: 99 · MODIFIES: 88 · imports_from: 77 · ON_BRANCH: 75 · calls: 30 · PARENT_OF: 19


## Input Scope
- Requested: auto
- Resolved: committed (source: default-auto)
- Included files: 51 · Candidates: 67
- Excluded: 9 untracked · 32300 ignored · 0 sensitive · 0 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.

## Graph Freshness
- Built from Git commit: `58cc149`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 13 edges
2. `cn()` - 13 edges
3. `useAuth()` - 10 edges
4. `AppShell()` - 10 edges
5. `Button` - 10 edges
6. `Card` - 10 edges
7. `TranslationKey` - 7 edges
8. `PensionCalculatorPage()` - 5 edges
9. `checkEligibility()` - 5 edges
10. `buildExplanation()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `99b8527 feat(skeleton): login page, dashboard shell, bottom nav, mock auth flow` --ON_BRANCH--> `feature/001-project-skeleton-login`  [EXTRACTED]
  git → git  _Bridges community 3 → community 2_

## Communities

### Community 0 - "Community 0"
Cohesion: 0.07
Nodes (38): AuthContext, AuthContextValue, DEMO_USER, LanguageContext, LanguageContextValue, MockUser, useAuth(), useLanguage() (+30 more)

### Community 1 - "Community 1"
Cohesion: 0.08
Nodes (29): inter, metadata, notoSansDevanagari, viewport, Providers(), Action, ActionType, actionTypes (+21 more)

### Community 2 - "Community 2"
Cohesion: 0.22
Nodes (29): feature/001-project-skeleton-login, feature/002-dashboard, feature/003-passbook, feature/004-withdrawal-checker, feature/005-006-claims, feature/007-pension-transfer, feature/008-edli-chatbot, main (+21 more)

### Community 3 - "Community 3"
Cohesion: 0.13
Nodes (16): 99b8527 feat(skeleton): login page, dashboard shell, bottom nav, mock auth flow, c9b116b feat(#001): project skeleton, mock login, i18n, dashboard shell, cn(), nextConfig, config, config, Badge(), BadgeProps (+8 more)

### Community 4 - "Community 4"
Cohesion: 0.15
Nodes (17): buildExplanation(), fmt(), REASON_LABEL_KEY, translateRequirementHi(), WithdrawCheckPage(), checkEligibility(), checkServiceEligibility(), FREQUENCY_NOTE (+9 more)

### Community 5 - "Community 5"
Cohesion: 0.24
Nodes (10): buildInsight(), calcPension(), fmt(), PensionCalculatorPage(), yearsMonths(), CardContent, CardDescription, CardFooter (+2 more)

### Community 6 - "Community 6"
Cohesion: 0.27
Nodes (8): ActiveClaimCard(), Filter, fmt(), fmtDate(), PastClaimCard(), TabsContent, TabsList, TabsTrigger

### Community 7 - "Community 7"
Cohesion: 0.24
Nodes (8): CATEGORIES, CATEGORY_DESC, ClaimCategory, ClaimFileWizard(), fmt(), formatEta(), REASON_MAP, Slider

### Community 8 - "Community 8"
Cohesion: 0.28
Nodes (8): AI_ACTIONS, container, DashboardPage(), fmt(), formatShortDate(), item, QUICK_ACTIONS, TIP_KEYS

### Community 9 - "Community 9"
Cohesion: 0.67
Nodes (3): LANG_NAMES, POST(), staticFallback()

## Knowledge Gaps
- **66 isolated node(s):** `LANG_NAMES`, `ClaimCategory`, `CATEGORIES`, `CATEGORY_DESC`, `REASON_MAP` (+61 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLanguage()` connect `Community 0` to `Community 5`, `Community 4`, `Community 6`, `Community 8`, `Community 7`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Why does `AppShell()` connect `Community 0` to `Community 5`, `Community 4`, `Community 6`, `Community 8`, `Community 7`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `cn()` connect `Community 3` to `Community 0`, `Community 5`, `Community 6`, `Community 1`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **What connects `LANG_NAMES`, `ClaimCategory`, `CATEGORIES` to the rest of the system?**
  _66 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.06901960784313725 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.08377896613190731 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.13054187192118227 - nodes in this community are weakly interconnected._