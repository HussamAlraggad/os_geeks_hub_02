---
target: OS Catalog page (src/pages/os/index.astro)
total_score: 22
p0_count: 0
p1_count: 2
p2_count: 2
timestamp: 2026-06-15T12-09-08Z
slug: src-pages-os-index-astro
---
# Critique: OS Catalog Page (src/pages/os/index.astro)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Filter/search update instantly with no transition |
| 2 | Match System / Real World | 3 | OS taxonomy fits tech audience |
| 3 | User Control and Freedom | 3 | Search, filters, compare bar provide control |
| 4 | Consistency and Standards | 4 | Token system consistent with rest of site |
| 5 | Error Prevention | 2 | Empty search produces "0 of 17" with no guidance |
| 6 | Recognition Rather Than Recall | 2 | Compare checkboxes tiny and easy to miss |
| 7 | Flexibility and Efficiency | 1 | No keyboard shortcuts for search/filter |
| 8 | Aesthetic and Minimalist Design | 3 | Clean card grid, consistent layout |
| 9 | Help Users Recover from Errors | 1 | No empty state on zero search results |
| 10 | Help and Documentation | 1 | No explanation of how compare works |
| **Total** | | **22/40** | **Acceptable** |

## Priority Issues

### [P1] Missing empty state for search/filter
- Blank grid + "Showing 0 of 17" when no matches
- Fix: Empty state with message, suggestion, "Clear filters" button

### [P1] No explanation of the compare feature
- Tiny "compare" checkbox with no context
- Fix: Inline hint, tooltip, or first-visit info banner

### [P2] Search/filter instant update is jarring
- Cards snap with no transition
- Fix: Brief fade on filtered items

### [P2] Compare bar state communication
- Button stays disabled without explanation
- Fix: "Select 2+ OSes to compare" when below threshold

### [P3] Card category labels hard to scan
- Tiny uppercase category label easy to miss
- Fix: More prominent or color-coded categories
