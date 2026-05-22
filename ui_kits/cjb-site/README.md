# `cjb-site` UI kit

High-fidelity recreation of Chris J. Bell's personal site — a single editorial scroll: nav → hero → selected work → writing → dark CTA section → footer.

## Components

| File | What it is |
| --- | --- |
| `NavBar.jsx` | Top nav. Wordmark left, links + accent CTA right. |
| `Hero.jsx` | Large Fraunces display heading, DM Sans subhead, primary + ghost CTAs, byline metadata. |
| `SelectedWork.jsx` | Three-column card grid. Each card: eyebrow, heading, body, link. |
| `WritingIndex.jsx` | Editorial list of writing entries — date, title, dek, tag. |
| `StatRow.jsx` | Four metric tiles. Mixed Fraunces + JetBrains Mono numerals. |
| `DarkCTA.jsx` | Dark section (#2a1215) — Workout Tracker pitch with stats. |
| `Footer.jsx` | Three-column footer with wordmark, links, version line. |

`index.html` composes the whole page. Open it to see the full system in context.

## Design context

Built from the written spec, not a codebase. If a real `chrisjbell.com` repo is later attached, this kit should be reconciled against it.

> **Substitution note.** Lucide icons via CDN; Google Fonts (Fraunces, DM Sans, JetBrains Mono).
