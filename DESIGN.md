<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

# Design System: os_geeks_hub_02

## 1. Overview

**Creative North Star: "The Deep Blue Terminal"**

A site that looks like it belongs in the terminal — monochrome-dominant, high contrast, functional — yet drenched in deep blue-teal as its ambient identity. The surface IS the color: the background carries the brand, not as an accent but as the lived-in atmosphere of the page. Mono-forward typography reinforces the CLI-native feel, while responsive motion (hover transitions, state shifts) keeps it feeling alive without distracting from the content.

This system rejects the generic tech blog: no white-on-gray Medium clone, no stock-photo hero banners, no decorative gradients. Every pixel earns its place by serving the information or the route to it.

**Key Characteristics:**
- Drenched color: deep blue-teal fills the background as the ambient environment
- Mono-forward: monospace type as a primary design feature, not just for code
- High contrast: text pops against the drenched background
- Functional motion: transitions serve state, not spectacle
- Terminal-native ethos: the browser feels more like a TTY than a magazine

## 2. Colors

**The Drenched Rule.** The background IS the color. Deep blue-teal saturates the canvas as an ambient environment rather than appearing as a contained accent or card. Text, borders, and interactive elements sit on top of this field using high-contrast neutrals — white or near-white for primary body text, muted versions of the same blue-teal at low lightness for secondary/supporting text. Accent colors (for links, interactive elements, highlights) are pulled from an adjacent or contrasting zone within the blue-teal family — slightly brighter, slightly different hue — so they read as interactive without introducing a foreign color.

- Primary surface/background: [deep blue-teal — to be resolved during implementation]
- Body text: [near-white — to be resolved during implementation]
- Muted/secondary text: [deep blue-teal at low lightness — to be resolved during implementation]
- Interactive accent: [brighter blue-teal or contrasting hue — to be resolved during implementation]

## 3. Typography

**Mono-forward.** Monospace is the primary design language — used for headings, body text, and UI labels alike — not relegated to code blocks. This gives the site an immediate terminal/console identity that differentiates it from every generic tech blog or corporate landing page.

- Primary typeface family: [monospace — to be chosen at implementation]
- Hierarchy to be established: display (hero), headline, body, label — all monospace, differentiated by weight and size rather than family change
- Line length capped at 65–75ch for readability; monospace at those widths reads naturally at larger viewports
- `text-wrap: balance` on headings

If a contrasting face is needed (e.g., a sans-serif for data-dense tables or secondary navigation), it must be clearly subordinate: a utilitarian complement, not a split personality.

## 4. Elevation

Flat by default. Depth is conveyed through the drenched background and the contrast of foreground elements against it, not through shadows or tiered surfaces. Interactive elements (buttons, links, hover states) may use subtle tonal shifts — but no drop shadows, no box-shadow layers. The terminal is the metaphor: one surface, one depth.

## 5. Components

No components exist yet. To be documented after implementation.

## 6. Do's and Don'ts

### Do:
- **Do** let the deep blue-teal background be the dominant visual — the surface is the color.
- **Do** use monospace as a design element across headings, body, and labels.
- **Do** maintain high contrast between body text and the drenched background.
- **Do** use responsive motion for state changes (hover, focus, active) — subtle shifts in opacity, transform, or color.
- **Do** keep the interface feeling functional, technical, and direct.

### Don't:
- **Don't** default to a white or light gray background — the drenched blue-teal is the canvas.
- **Don't** use a generic tech blog aesthetic: no Medium-style white cards on gray backgrounds, no stock photos, no decorative hero gradients.
- **Don't** add drop shadows or box-shadows — the terminal is flat.
- **Don't** use decorative type treatments (gradient text, glassmorphism, thick colored border accents).
- **Don't** design like a corporate SaaS landing page.
