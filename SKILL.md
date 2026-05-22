---
name: cjb-design
description: Use this skill to generate well-branded interfaces and assets for Chris J. Bell — personal site and the Workout Tracker web app. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping or production work.
user-invocable: true
---

# CJB design system

Warm editorial-athletic. Premium training journal meets product strategy document. Sophisticated, slightly restrained, with one strong accent (burnt copper).

## Start here

1. Read `README.md` — full brand context, content fundamentals, visual foundations, iconography.
2. Read `colors_and_type.css` — CSS custom properties + base element styles. Drop this into any project as a baseline.
3. Read `tailwind.config.js` — Tailwind `extend` block. Paste into any Astro / Next / Vite repo.

## What's here

| Path | What it is |
| --- | --- |
| `README.md` | Brand context, voice, visual foundations, iconography |
| `colors_and_type.css` | Tokens (CSS custom properties) + base element styles |
| `tailwind.config.js` | Tailwind `extend` block — colors, type, spacing, radii, shadows |
| `assets/` | Logos, monogram |
| `preview/` | Living style-guide cards (one HTML file per token / component) |
| `ui_kits/cjb-site/` | Personal site UI kit — composable JSX components + index.html |

## Working with this skill

**Throwaway prototypes / mocks / slides.** Copy the assets you need into the output folder, link `colors_and_type.css`, and use the Fraunces + DM Sans + JetBrains Mono trio (loaded from Google Fonts). Reference the UI-kit components for layout patterns — don't reinvent the wheel.

**Production code.** Use `tailwind.config.js` as the Tailwind extension and `colors_and_type.css` for CSS custom properties + base element styles. The two are designed to coexist. Reference the UI-kit JSX as patterns, not as drop-in components — they're recreations, not production library code.

**If the user invokes this skill with no further guidance**, ask them what they want to build, what surface (personal site, the Workout Tracker, a marketing page, a deck, a mock), and what they want to vary. Then act as an expert designer who outputs HTML artifacts or production-style code.

## Non-negotiables

- **One accent only** — burnt copper `#C95B1F`. If two copper elements compete in a single view, one of them is wrong.
- **Fonts:** Fraunces (display) + DM Sans (body) + JetBrains Mono (data). No Inter, Roboto, Space Grotesk, or system fonts.
- **Spacing:** strict 8pt grid. Allowed values `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.
- **Radii:** 4px buttons, 6px cards/inputs, 999px badges. Nothing larger than 6px on a large surface.
- **Shadows:** warm-tinted (`rgba(42,18,21,…)`) — never neutral gray.
- **No emoji.** No purple gradients. No glassmorphism. No mesh backgrounds.
- **Voice:** direct, considered, understated. "I" for Chris, "you" for the reader, never "we."
- **Sentence case** in headings, buttons, and labels — never Title Case CTAs.
