/**
 * CJB Design System — Tailwind extend block.
 *
 * Drop into any Astro/Next/Vite project. Pairs with colors_and_type.css
 * for CSS custom properties + base element styles.
 *
 * Usage:
 *   import cjb from "./tailwind.config.cjb.js";
 *   export default { theme: { extend: cjb.theme.extend }, ... };
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        bg:           "#f0eee9",
        surface:      "#ffffff",
        dark:         "#2a1215",
        "muted-dark": "#5c2b2e",
        accent: {
          DEFAULT: "#C95B1F",
          hover:   "#a94c1a",
        },
        coral:        "#ff8a80",
        success:      "#2E8757",
        muted:        "#666666",
        subtle:       "#999999",
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs:   ["0.64rem",  { lineHeight: "1.5" }],
        sm:   ["0.8rem",   { lineHeight: "1.5" }],
        base: ["1rem",     { lineHeight: "1.55" }],
        lg:   ["1.25rem",  { lineHeight: "1.5" }],
        xl:   ["1.563rem", { lineHeight: "1.35" }],
        "2xl":["1.953rem", { lineHeight: "1.25" }],
        "3xl":["2.441rem", { lineHeight: "1.18" }],
        "4xl":["3.052rem", { lineHeight: "1.1" }],
      },
      spacing: {
        // 8pt grid — Tailwind's default 4px step is fine; these aliases
        // give you semantic names that match the design system.
        "grid-1":  "4px",
        "grid-2":  "8px",
        "grid-3":  "12px",
        "grid-4":  "16px",
        "grid-6":  "24px",
        "grid-8":  "32px",
        "grid-12": "48px",
        "grid-16": "64px",
        "grid-24": "96px",
        "grid-32": "128px",
      },
      borderRadius: {
        button: "4px",
        card:   "6px",
        pill:   "999px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(42,18,21,0.06)",
        md: "0 4px 12px rgba(42,18,21,0.08)",
        lg: "0 12px 32px rgba(42,18,21,0.10)",
      },
      transitionTimingFunction: {
        "cjb": "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "240ms",
        slow: "480ms",
      },
    },
  },
};
