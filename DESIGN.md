# Design System: os_geeks_hub_02

## 1. Overview

**Creative North Star: "The Near-Black Terminal"**

A site that looks like it belongs in the terminal — near-black blue-teal drenched background, mono-forward typography, high contrast, flat elevation. The surface IS the color: deep ambient blue-teal fills the canvas as an immersive atmosphere, not as a contained accent or card.

This system rejects the generic tech blog: no white-on-gray Medium clone, no stock-photo hero banners, no decorative gradients. Every pixel earns its place serving the information or the route to it.

**Key Characteristics:**
- Drenched surface: near-black blue-teal fills the background as an ambient environment
- Mono-forward: JetBrains Mono across headings, body, and UI labels — not relegated to code blocks
- High contrast: text pops against the drenched background (≥7:1 body text target)
- Flat elevation: one surface, no shadows — the terminal metaphor
- Functional motion: transitions serve state, not spectacle

## 2. Colors

### Dark Mode (default)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `oklch(0.03 0.025 200)` | Primary surface/background — near-black blue-teal canvas |
| `--ink` | `oklch(0.92 0.008 200)` | Primary body text — near-white with subtle teal cast |
| `--surface` | `oklch(0.10 0.04 200)` | Elevated card/container surfaces against the deep bg |
| `--primary` | `oklch(0.65 0.10 200)` | Interactive elements, links, highlights — blue-teal accent |
| `--accent` | `oklch(0.60 0.14 30)` | Secondary interactive color — warm copper/amber |
| `--muted` | `oklch(0.62 0.02 200)` | Secondary text, labels, metadata |

### Light Mode

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `oklch(0.95 0.008 200)` | Light surface — very light teal-tinted, not sterile white |
| `--ink` | `oklch(0.15 0.01 200)` | Body text — near-black with subtle teal cast |
| `--surface` | `oklch(0.90 0.012 200)` | Card surfaces |
| `--primary` | `oklch(0.45 0.10 200)` | Interactive elements |
| `--accent` | `oklch(0.50 0.14 30)` | Secondary interactive — warm copper |
| `--muted` | `oklch(0.40 0.015 200)` | Secondary text |

### Color rules

- Body text on `--bg` must achieve ≥7:1 contrast (WCAG AAA preferred).
- Gray text (muted) uses a darker shade of the background's own hue (200°), not a true neutral gray.
- Surface color sits between bg and ink on the lightness axis, maintaining the teal hue at low chroma.
- Accent (warm copper) provides the only hue contrast on the page — used sparingly for links, highlights, and secondary interactive elements.
- Ramp: dark bg (3%) → surface (10%) → muted text (62%) → ink (92%). The jump from 10% to 62% creates room for readable secondary text without hitting full contrast.

## 3. Typography

### Primary typeface

**JetBrains Mono** — a developer-friendly monospace with clear distinction between similar characters (I/l/1, O/0). Weights 400–800 used across all roles.

```css
--font-mono: 'JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', monospace;
```

### Type scale

| Token | Size | Weight | Usage |
|-------|------|--------|-------|
| `--text-xs` | 0.75rem (12px) | 500–600 | Labels, metadata, category badges |
| `--text-sm` | 0.875rem (14px) | 400–500 | Body copy in cards, secondary text |
| `--text-base` | 1rem (16px) | 400 | Primary body text |
| `--text-lg` | 1.125rem (18px) | 500 | Hero subtitle, featured text |
| `--text-xl` | 1.25rem (20px) | 600–700 | Card headings, section subheads |
| `--text-2xl` | 1.5rem (24px) | 600 | Section headings |
| `--text-3xl` | clamp(1.75rem, 3vw, 2.25rem) | 600–700 | Sub-page headings |
| `--text-4xl` | clamp(2rem, 4vw, 3rem) | 700 | Page-level headings |
| `--text-5xl` | clamp(2.5rem, 5vw, 4rem) | 700–800 | Hero / display heading |

### Typography rules

- Monospace is used for **everything**: headings, body text, labels, buttons. No family change for hierarchy — differentiation comes from weight and size.
- Body line length capped at 65–75ch via `max-width`. Monospace at these widths is readable at large viewports.
- `text-wrap: balance` on h1–h3 for even line lengths.
- `text-wrap: pretty` on body paragraphs to reduce orphans.
- Heading letter-spacing: `-0.02em` minimum on display sizes to prevent characters touching.
- No uppercase-only "eyebrow" kickers above every section. Use category labels or numbered sequences only where order carries information.

### Potential secondary face

If a contrasting face is ever needed (data tables, dense metadata, secondary navigation), use a **utilitarian sans-serif** like Inter or system-ui. It must be clearly subordinate — a complement, not a split personality. Currently unused.

## 4. Elevation

**Flat by default.** Depth is conveyed through contrast of foreground elements against the drenched background, not through shadows or tiered surfaces.

- `--surface` is the only raised layer: used for cards, inputs, and control panels.
- Surface distinguished from bg by a +0.07 lightness bump (10% vs 3%) and a subtle border: `1px solid color-mix(in oklch, var(--primary) 10%, transparent)`.
- No `box-shadow`. No `drop-shadow`. No tiered cards.
- Terminal metaphor: one surface, one depth. Interaction feedback uses tonal shifts, not elevation changes.

## 5. Motion

### Principles

- Motion is intentional, not decorative — transitions serve state changes (hover, focus, active, page transitions).
- Ease-out curves only: `ease` or `0.2s ease`.
- No bounce, no elastic, no spring.
- No layout-animating properties unless truly needed.

### Component motions

- **Link/button hover**: color transition 0.2s ease. Arrow glyphs translate 4px on hover.
- **Card hover**: border-color brightens (+15% primary mix), optional `translateY(-2px)`.
- **Focus**: 2px solid outline on `--primary`, 2px offset.
- **Compare bar**: fixed position, backdrop-filter blur on dark bg.
- **Search/filter**: instant — no animation on list filtering.

### Reduced motion

- `@media (prefers-reduced-motion: reduce)` collapses all transitions to 0s.
- Backdrop-filter also removed in reduced motion.
- No content visibility gated on animation — reveals must work without transitions.

## 6. Components

### Nav

Fixed top bar, max-width 1200px centered. Logo (⎔ icon + "os_geeks_hub") on left, text links on right (OSes, Blog, Docs). Mono, uppercase tracking 0.05em on nav links. `--muted` color default → `--ink` on hover.

### Hero

Full viewport-height section (80vh min), centered content. Heading stacked vertically with accent color on first line. Two buttons: primary (filled `--primary`) and ghost (bordered `--ink`). Arrow shifts right on hover.

### Buttons

Two variants:
- **Primary**: filled `--primary` bg, `--bg` text. Hover: transparent bg, `--primary` text + border.
- **Ghost**: transparent bg, `--ink` border + text. Hover: `--ink` bg, `--bg` text.

Both: uppercase, 0.08em tracking, mono, 0.2s ease transitions.

### Featured OS card

Two-column grid (content + visual icon). Surface bg with subtle primary-tinted border that brightens on hover. Three links (Details, Website, Documentation). Prominent "Featured OS" label.

### OS catalog card

Grid card (`repeat(auto-fill, minmax(340px, 1fr))`). Surface bg, category badge, name, tagline, summary, and three action links. Compare checkbox in top-left. Search + filter controls above the grid.

### Compare bar

Fixed bottom bar, surface bg with backdrop-filter blur. Shows selected count + "Compare" CTA that enables at 2+ selections. Updates URL query params.

### Doc card

Stacked list layout (not a grid). Surface bg, title + description + ↗ arrow. Hover: border brightens, card shifts 4px right.

### Blog list

Single-column, bordered separators between posts. Date, title, excerpt, "Read →" link. Clean, linear, scannable.

### Blog post

Single-column prose layout (720px max). Title, date, body with headings parsed from markdown-style `**bold**` lines. Mono body text throughout.

### Footer

Three-tier: brand + tagline, link rows, legal text. Subtle primary-tinted top border.

### Form elements

- Search input: surface bg, primary-tinted border, mono, icon on left.
- Filter buttons: outlined pills, `--muted` default, `--primary` filled when active.
- Checkboxes: 14–16px, `accent-color: var(--primary)`, custom label transitions.

## 7. Z-index scale

```
--z-dropdown:       100
--z-sticky:         200
--z-modal-backdrop: 300
--z-modal:          400
--z-toast:          500
--z-tooltip:        600
```

## 8. Do's and Don'ts

### Do

- Let the near-black blue-teal background be the dominant visual — the surface is the color.
- Use monospace as a design element across all type roles: headings, body, labels.
- Maintain ≥7:1 contrast between body text and the drenched background.
- Use responsive motion for state changes (hover, focus, active) — subtle shifts in opacity, transform, or color.
- Keep the interface feeling functional, technical, and direct.
- Use `color-mix(in oklch, var(--primary) X%, transparent)` for borders — keeps them on-hue with the brand.
- Use the warm copper accent sparingly — it's the only hue contrast on the page.

### Don't

- Don't default to a white or light gray background — the drenched blue-teal is the canvas.
- Don't use a generic tech blog aesthetic: no Medium-style white cards on gray backgrounds, no stock photos, no decorative hero gradients.
- Don't add drop shadows or box-shadows — the terminal is flat.
- Don't use decorative type treatments (gradient text, glassmorphism, thick colored border accents).
- Don't design like a corporate SaaS landing page.
- Don't use uppercase "eyebrow" labels above every section — choose a different cadence.
- Don't use warm-tinted neutrals "for warmth" — the near-black bg and copper accent carry the brand.
