/* Wordmark + NavBar */

function Wordmark({ size = 18 }) {
  // Underline tracks the J. via text-decoration on that tspan only.
  // Stroke thickness scales with type size; offset keeps it just below baseline.
  const thickness = Math.max(2, Math.round(size * 0.10));
  const offset = Math.round(size * 0.18);
  return (
    <span style={{
      fontFamily: "'Fraunces', Georgia, serif",
      fontSize: size,
      fontWeight: 500,
      letterSpacing: "-0.02em",
      color: "var(--dark)",
      lineHeight: 1,
      whiteSpace: "nowrap",
      fontVariationSettings: "'opsz' 144",
    }}>
      Chris{" "}
      <span style={{
        fontStyle: "italic",
        textDecoration: "underline",
        textDecorationColor: "var(--accent)",
        textDecorationThickness: `${thickness}px`,
        textUnderlineOffset: `${offset}px`,
      }}>J.</span>{" "}
      Bell
    </span>
  );
}

function NavBar({ active = "Work" }) {
  const links = ["Work", "Writing", "About"];
  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 10,
      background: "rgba(240,238,233,0.92)",
      backdropFilter: "saturate(160%) blur(6px)",
      borderBottom: "1px solid var(--border-soft)",
    }}>
      <div className="container" style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
      }}>
        <a href="#" style={{ textDecoration: "none" }}><Wordmark /></a>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map(l => (
            <a key={l} href="#" style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: l === active ? "var(--accent)" : "var(--dark)",
              textDecoration: "none",
            }}>{l}</a>
          ))}
          <a href="#" className="btn btn-primary" style={{ padding: "8px 14px", fontSize: 13 }}>
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  );
}

Object.assign(window, { Wordmark, NavBar });
