---
target: the landing page (src/pages/index.astro)
total_score: 27
p0_count: 0
p1_count: 2
p2_count: 3
timestamp: 2026-06-15T11-40-29Z
slug: src-pages-index-astro
---
# Critique: Landing Page (src/pages/index.astro)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | No scroll indicator, no active nav state on homepage, no loading states |
| 2 | Match System / Real World | 3 | Terminal language fits audience; "BSD kernels" jargon is acceptable for the target |
| 3 | User Control and Freedom | 3 | Clear nav, external links open in new tabs; missing skip-to-content |
| 4 | Consistency and Standards | 4 | Token system used flawlessly across all components |
| 5 | Error Prevention | 3 | Static page with no forms; rel="noopener noreferrer" on all external links ✓ |
| 6 | Recognition Rather Than Recall | 3 | All links text-labeled, nav always visible; no inline contextual cues |
| 7 | Flexibility and Efficiency | 1 | No keyboard shortcuts, no skip links, one rigid path through content |
| 8 | Aesthetic and Minimalist Design | 3 | Clean, committed drenched palette; `_>` decoration at 0.4 opacity reads as filler |
| 9 | Help Users Recover from Errors | 3 | No forms to error on; static content links work as expected |
| 10 | Help and Documentation | 2 | "Docs" link in nav is the only help; no inline context or tooltips |
| **Total** | | **27/40** | **Acceptable** |

## Anti-Patterns Verdict

**Does this look AI-generated?** Partially, in specific choices — but overall, no. The near-black teal drenched background, mono-forward typography as a primary design feature, and warm copper accent are distinctive moves. Three things flag "could be AI": (1) numbered principle markers in About section, (2) all body paragraphs in muted, (3) the `_>` decorative icon at 0.4 opacity reads as filler.

**Deterministic scan:** Zero findings — no gradient text, no glassmorphism, no side-stripe borders, no eyebrow kickers, no hero-metric template.

## Overall Impression

Strong distinctive visual identity. The near-black teal drenched background + mono-forward typography + warm copper accent sets the site apart. The biggest problem: body text hierarchy is one-dimensional — every paragraph uses `--muted`, making all content feel secondary.

## What's Working

1. **The drenched near-black teal background** — most successful design decision, immediately communicates "not a generic tech blog"
2. **Mono-forward typography applied consistently** — JetBrains Mono across all roles is a committed, differentiating choice
3. **Consistent interaction language** — all hover states follow the same pattern, cohesive token system

## Priority Issues

### [P1] All body text uses `--muted` — no primary/secondary hierarchy
- **What**: Hero subtitle, FeaturedOS description, About paragraph text, and footer all use `color: var(--muted)`
- **Why it matters**: No typographic hierarchy for content; everything below heading reads as secondary/diminished
- **Fix**: Use `--ink` for primary body paragraphs, reserve `--muted` for labels and metadata
- **Command**: `/impeccable typeset`

### [P1] No skip-to-content link or keyboard-first navigation
- **What**: No skip link, no keyboard shortcuts, 11+ tab stops before reaching content
- **Why it matters**: WCAG failure — keyboard users must traverse entire hero before any content
- **Fix**: Add skip-to-content link, section anchor nav, consider arrow-key navigation
- **Command**: `/impeccable harden`

### [P2] `_>` decorative icon in FeaturedOS at 0.4 opacity reads as placeholder
- **What**: FeaturedOS card has large `_>` symbol at 0.4 opacity in secondary column
- **Why it matters**: Suggests hesitation; hidden on mobile anyway
- **Fix**: Remove or commit to it at full opacity as a real visual element
- **Command**: `/impeccable polish`

### [P2] No page-load entrance motion
- **What**: All content appears instantly on load
- **Why it matters**: Page feels static despite dramatic visual language
- **Fix**: Add staggered entrance (nav → hero → featured → about on scroll)
- **Command**: `/impeccable animate`

### [P2] No active nav state on current page
- **What**: Homepage nav has no "you are here" indicator
- **Why it matters**: Loss of orientation
- **Fix**: Add aria-current="page" or active class
- **Command**: `/impeccable polish`

### [P3] Hero 80vh on all viewports
- **What**: `.hero { min-height: 80vh }` with no short-viewport override
- **Why it matters**: On short laptops, hero consumes nearly entire viewport with one non-interactive message
- **Fix**: Add viewport-height-aware override or scroll-down indicator
- **Command**: `/impeccable adapt`

## Persona Red Flags

**Jordan (Confused First-Timer):** No mission statement above the fold; hero jargon ("routed", "the source") may confuse beginners; no search bar on homepage.

**Riley (Deliberate Stress Tester):** FeaturedOS will crash if no OS has `featured: true` (no null guard); external links properly handled.

**Casey (Distracted Mobile User):** Primary CTAs centered mid-page (not in thumb zone); no bottom-fixed nav.

**Marcus (IT Professional/Researcher):** No quick credibility stat ("we track N OSes"); no direct path to specific OS info from hero.

## Minor Observations

- About section numbering (1/2/3) could use terminal-prompt styling (`$ browse`) instead of bold numbers
- Nav missing "Compare" link
- Footer legal text at 50% muted opacity may need contrast verification
