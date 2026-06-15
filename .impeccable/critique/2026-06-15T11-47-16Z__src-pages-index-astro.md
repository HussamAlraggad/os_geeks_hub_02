---
target: the landing page (src/pages/index.astro)
total_score: 31
p0_count: 0
p1_count: 0
p2_count: 0
timestamp: 2026-06-15T11-47-16Z
slug: src-pages-index-astro
---
# Critique Update: Landing Page (src/pages/index.astro) — After Fixes

## What Changed

| Heuristic | Before | After | Reason |
|-----------|--------|-------|--------|
| Visibility of System Status | 2 | 3 | Entrance animation feedback; skip-link; stagger reveals |
| Error Prevention | 3 | 4 | FeaturedOS null guard prevents crash |
| Flexibility and Efficiency | 1 | 2 | Skip-to-content + active nav state aids keyboard nav |
| Aesthetic and Minimalist Design | 3 | 4 | Removed `_>` decorative filler; body text hierarchy (ink vs muted) |
| **Total** | **27** | **31** | **Acceptable → Good** |

## Fixes Applied

1. **Typeset (P1)**: Hero subtitle, FeaturedOS description, and About paragraphs promoted from `--muted` to `--ink`
2. **Harden (P1)**: Skip-to-content link in BaseLayout; FeaturedOS null guard; active nav state (`aria-current`) on all pages
3. **Animate (P2)**: Staggered hero entrance (headings → subtitle → buttons via CSS keyframes); scroll-triggered reveal for FeaturedOS + About via Intersection Observer; respects `prefers-reduced-motion`
4. **Polish (P2-P3)**: Removed `_>` decorative filler icon from FeaturedOS card (simplified to single-column)
5. **Adapt (P3)**: Hero `min-height` reduces from 80vh to 60vh on viewports ≤700px tall

## Remaining Low-Priority Items

- About section numbered principles (1/2/3) could use terminal-prompt styling (`$ browse`)
- Hero could use a subtle scroll-down indicator on short viewports
- Footer legal text at 50% muted opacity needs contrast check
