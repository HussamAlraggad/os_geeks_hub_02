---
target: Compare page (src/pages/compare.astro)
total_score: 22
p0_count: 0
p1_count: 1
p2_count: 2
timestamp: 2026-06-15T12-09-09Z
slug: src-pages-compare-astro
---
# Critique: Compare Page (src/pages/compare.astro)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Chips, count, URL sync work well |
| 2 | Match System / Real World | 3 | Table format is familiar |
| 3 | User Control and Freedom | 3 | Can remove OSes, shareable URL |
| 4 | Consistency and Standards | 3 | Site tokens, sticky headers |
| 5 | Error Prevention | 1 | No duplicate guard; table overflow with no hint |
| 6 | Recognition Rather Than Recall | 2 | Must remember which OSes were checked |
| 7 | Flexibility and Efficiency | 2 | URL sharing is efficient |
| 8 | Aesthetic and Minimalist Design | 3 | Clean table, row hover highlights |
| 9 | Help Users Recover from Errors | 1 | Empty state passive, no CTA back to catalog |
| 10 | Help and Documentation | 1 | No column explanations, no legend |
| **Total** | | **22/40** | **Acceptable** |

## Priority Issues

### [P1] No way back to catalog from empty state
- "Select at least two" but no prominent CTA
- Fix: Add "Browse OSes →" button in empty state

### [P2] Horizontal table overflow on mobile
- No scroll indicator when table is wide
- Fix: Scroll gradient or "scroll for more" affordance

### [P2] Category groups need visual separation
- Hard to see where groups begin/end
- Fix: Visual separators between categories

### [P3] Feature row numbering is misleading
- Numbers imply correlation between different OSes' features
- Fix: Remove numbers, just list features per cell
