/* Writing index — editorial list */

function WritingItem({ date, title, dek, tag, read }) {
  return (
    <a href="#" style={{
      display: "grid",
      gridTemplateColumns: "120px 1fr 90px",
      gap: 28,
      padding: "20px 0",
      borderTop: "1px solid var(--border-soft)",
      alignItems: "baseline",
      textDecoration: "none",
      color: "var(--dark)",
    }}>
      <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>{date}</span>
      <div>
        <div style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
          fontVariationSettings: "'opsz' 48",
          marginBottom: 4,
        }}>{title}</div>
        <div style={{ fontSize: 14, color: "var(--muted)", maxWidth: 560 }}>{dek}</div>
        <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{
            fontSize: 11,
            fontWeight: 600,
            background: "rgba(42,18,21,0.06)",
            color: "var(--muted-dark)",
            padding: "3px 10px",
            borderRadius: 999,
          }}>{tag}</span>
        </div>
      </div>
      <span className="mono" style={{ fontSize: 12, color: "var(--subtle)", textAlign: "right" }}>
        {read} min
      </span>
    </a>
  );
}

function WritingIndex() {
  const items = [
    { date: "2026 · 04 · 12", title: "On building things alone", dek: "What twelve months of solo development taught me about scope, ego, and the rhythm of one-person teams.", tag: "Essays", read: 9 },
    { date: "2026 · 03 · 02", title: "Product strategy for very small teams", dek: "The bare minimum strategy doc you can keep on one page — and the cadence that makes it actually useful.", tag: "Product", read: 6 },
    { date: "2026 · 01 · 18", title: "A training journal, on paper first", dek: "The Workout Tracker started in a notebook. Here's what kept and what got cut when it moved to a screen.", tag: "Tracker", read: 4 },
    { date: "2025 · 11 · 03", title: "Notes from a marathon block", dek: "12 weeks of training, 4 lessons that survived. Mostly about restraint.", tag: "Training", read: 7 },
  ];
  return (
    <section id="writing" style={{ padding: "64px 0" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontSize: 36 }}>Writing</h2>
          <a href="#" style={{
            fontSize: 13, color: "var(--muted-dark)", fontWeight: 500,
            display: "inline-flex", alignItems: "center", gap: 6,
            textDecoration: "none",
          }}>
            Archive <IconArrowRight size={14} />
          </a>
        </div>
        <div>
          {items.map(it => <WritingItem key={it.title} {...it} />)}
          <div style={{ borderTop: "1px solid var(--border-soft)" }} />
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { WritingItem, WritingIndex });
