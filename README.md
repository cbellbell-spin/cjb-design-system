# CJB Design System

Personal brand system for **Chris J. Bell** — senior product leader and solo developer. Spans his personal site, AI-powered tools, and a **Workout Tracker** web app.

Note: "Cadence" is a Cowork plugin Chris ships; it's not a standalone surface and is not covered by this system.

The system is built to be portable across multiple Astro + Tailwind + React web properties: a Tailwind `extend` block plus CSS custom properties is the canonical implementation.

## Sources

This system was authored from a written specification provided by Chris. No codebase, Figma file, or existing site was attached at project start — if those are added later, the README's Sources section should be expanded to enumerate them (full Figma URLs, GitHub repos, codebase paths) so the system can be reconciled against the source of truth.

> **Note to Chris:** if you have an existing repo, a Figma library, or screenshots of any of your sites, attach them via the Import menu so the kit components can be reconciled against real source.

---

## Brand at a glance

**Aesthetic direction.** Warm editorial-athletic. Premium training journal meets product strategy document. Not a startup landing page. Not a fitness-app cliché. Sophisticated, slightly restrained, one strong accent — burnt copper — used surgically.

**Voice.** A senior operator who has shipped a lot and doesn't need to perform it. Plain language, short sentences, low jargon. First-person singular for Chris's own work; second-person ("you") when addressing the reader.

**Products covered**

| Product | Surface | Notes |
| --- | --- | --- |
| `chrisjbell.com` (personal site) | Marketing + writing | Hero, work, writing index, contact. Editorial layout. |
| **Workout Tracker** | Web app (when it gets a web presence) | Training-journal web app — plan, log, adjust. |
| AI-powered tools | Standalone web apps | Smaller utilities that share the same shell. |

---

## Content fundamentals

**Voice.** Direct, considered, slightly understated. Reads like a senior individual contributor writing a doc, not a marketing team writing a landing page. Confidence comes from specificity, not adjectives.

**Person.**
- **"I"** when Chris is the subject ("I build product strategy tooling," "I'm a solo developer").
- **"You"** when addressing the reader on tool and tracker surfaces ("Your week at a glance," "You ran 32 miles this month").
- **No "we."** There is no team. Don't fabricate one.

**Casing.** Sentence case everywhere — headings, buttons, nav links, badges. No Title Case CTAs. No ALL-CAPS UI labels (uppercase eyebrows are an exception, tracked +0.08em).

**Punctuation.** Em-dashes — yes, used sparingly. Oxford commas. Periods on full sentences only; not on headings, buttons, or labels. Single space after periods.

**Numbers.** Numerals for everything quantitative — `32 miles`, `4 sessions`, `2:14 pace`. Spell out only when starting a sentence. Set in JetBrains Mono when the number is the message (metric tiles, table cells, code).

**Emoji.** **Never.** Not in UI, not in copy. If a glyph is required, use an icon from the Lucide set.

**Tone examples**

> ✓ "I build product strategy tooling and the Workout Tracker — a training journal that learns from your week."
> ✗ "Hi! 👋 I'm Chris, and I'm passionate about building amazing products that delight users!"

> ✓ "Your tempo run is on Thursday. 6 miles at 7:45/mi."
> ✗ "Time to crush it 💪 Let's get after your tempo run!"

> ✓ "Writing on product, training, and the long tail of building things alone."
> ✗ "Welcome to my blog! Check out my latest thoughts on a variety of topics."

**Length.** Short. A hero subhead is one sentence, two at most. A feature card body is ≤ 22 words. A button label is ≤ 3 words. Cut adverbs first.

---

## Visual foundations

### Surface palette

The system runs on a **warm cream parchment** (`#f0eee9`) as default page background. White (`#ffffff`) is reserved for elevated surfaces — cards, panels, the inside of inputs. Dark sections use `#2a1215` (near-black with a red undertone) to alternate page sections; they are not the default.

Avoid pure white pages. Avoid pure black sections. Both feel cold and break the editorial register.

### Accent discipline

One accent: **burnt copper `#C95B1F`**. Used for primary CTAs, links, the underline on the wordmark, the active state on nav, and the singular highlight in a chart. If a screen has two copper elements competing for attention, one of them is wrong.

**Coral `#ff8a80`** appears only on small status badges and tags — never on backgrounds, never on type, never on CTAs.

### Type

- **Fraunces** — display headings, hero copy, metric numbers. Variable font; the optical-size axis (`opsz`) is pushed to 144 at 3xl+ for the editorial display feel, and dropped to 14 at body sizes.
- **DM Sans** — body, UI, labels, nav, buttons. 400 / 500 / 600.
- **JetBrains Mono** — code, raw data, table numerics.

Modular scale on the Major Third (1.25). See `colors_and_type.css`.

> **Font substitution note.** Fraunces, DM Sans, and JetBrains Mono are all linked from Google Fonts. If Chris wants self-hosted files, drop the `.woff2` files into `fonts/` and update `colors_and_type.css` to use the local `@font-face` declarations instead.

### Spacing

Strict 8pt grid. Allowed values: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`. No arbitrary numbers between grid points. `12px` and `4px` are concessions for tight UI (badge padding, icon gaps) — everything else uses 8-multiples.

### Backgrounds

- Default: solid cream (`#f0eee9`).
- Section break: solid dark (`#2a1215`).
- **No gradients.** No purple. No glassmorphism. No mesh backgrounds. No noise overlays.
- Full-bleed photography is allowed for hero sections on the Workout Tracker — warm, golden-hour, slightly grainy. Not stock-fitness people with white teeth.

### Borders

`1px solid` in muted dark or a 8% black-tinted version of the surface. Dividers in dark sections use `#5c2b2e`. No double borders, no inset borders.

### Corner radii

- Cards, inputs, panels: **6px**
- Buttons: **4px**
- Badges, pills: **999px**
- Avatars: **999px**

Tight, restrained radii. Nothing softer than 6px on a large surface — that's the line between "editorial" and "consumer app."

### Shadows

Warm-tinted, low-spread. Always tinted with the dark token, never neutral gray.

```css
--shadow-sm: 0 1px 2px rgba(42,18,21,0.06);
--shadow-md: 0 4px 12px rgba(42,18,21,0.08);
--shadow-lg: 0 12px 32px rgba(42,18,21,0.10);
```

Cards default to `--shadow-sm`. Elevation steps up on hover, never down.

### Motion

Subtle. Restrained. Editorial — not playful.

- **Easing:** `cubic-bezier(0.2, 0.7, 0.2, 1)` (gentle out)
- **Duration:** 150ms for hover/focus, 240ms for layout, 480ms for scroll-reveals
- **Scroll reveal:** fade + 12px translateY. One element at a time, or a small stagger (60ms).
- **No bouncing. No spring. No scale > 1.02 on hover.**

### Interactive states

Every interactive element defines all three states.

| State | Treatment |
| --- | --- |
| **Hover** | Primary button: bg darkens 15% (`#a94c1a`). Ghost button: bg → cream tint, border darkens. Link: underline thickens. Card: shadow steps up to `--shadow-md`. |
| **Focus** | 2px copper ring at 2px offset (`outline: 2px solid #C95B1F; outline-offset: 2px`). Never remove the ring. |
| **Active** | Button: 95% scale + 1px translate-down. Card: shadow drops to `--shadow-sm`. |
| **Disabled** | 40% opacity, `cursor: not-allowed`. No color change. |

### Transparency & blur

Effectively unused. No backdrop blur, no translucent panels. Surfaces are opaque. The only place transparency appears is in the shadow tokens.

### Imagery

When present: warm, grainy, golden-hour, low contrast. Trail running, gym chalk, hand-written notebooks, kitchen tables with coffee. **Avoid:** stock fitness models, stadium lighting, neon, vector illustrations of people.

---

## Iconography

**Set:** [Lucide](https://lucide.dev) — sourced via CDN (`lucide@latest`). 1.5px stroke, rounded line caps, no fills. Sized at `16 / 20 / 24px` to match the type scale.

**Color:** Inherit `currentColor`. In light surfaces icons sit at `--muted-dark`; in dark surfaces at `--background`. Accent copper is reserved for active or selected states.

**No emoji. No unicode glyphs as icons. No hand-drawn SVGs.** If Lucide doesn't have it, ask before improvising.

**Custom marks.**
- Wordmark `assets/logo.svg` — Fraunces "Chris J. Bell" with an italic "J." and copper underline beneath the J. For web rendering, prefer the HTML/CSS implementation in `ui_kits/cjb-site/NavBar.jsx` (the `<Wordmark>` component) so the underline tracks the J's rendered position at any size. The SVG is for print/export.
- Monogram `assets/monogram.svg` — `CJB` set tight, for favicons and small avatars.

> **Substitution flag.** Lucide is used as a stand-in for any in-house icon set Chris may already use on his sites. If a custom set exists, drop the SVGs into `assets/icons/` and update this section.

---

## Index

Root files
- `README.md` — this file
- `colors_and_type.css` — tokens (CSS custom properties + utility classes)
- `tailwind.config.js` — Tailwind `extend` block; copy-paste into any Astro/Next/Vite repo
- `SKILL.md` — Agent Skill manifest

Folders
- `assets/` — logos, monogram
- `preview/` — design-system reference cards (rendered in the Design System tab)
- `ui_kits/cjb-site/` — personal site UI kit
- `fonts/` — empty; substitute Google Fonts in use. Drop `.woff2` files here for self-hosting.
