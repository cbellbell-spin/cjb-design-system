/* StatRow — four metric tiles across */

function StatTile({ label, value, unit, delta, mono = false }) {
  return (
    <div style={{
      background: "var(--surface)",
      border: "1px solid var(--border-soft)",
      borderRadius: 6,
      padding: 24,
    }}>
      <div className="eyebrow" style={{ marginBottom: 14 }}>{label}</div>
      <div style={{
        fontFamily: mono ? "'JetBrains Mono', monospace" : "'Fraunces', Georgia, serif",
        fontSize: mono ? 36 : 44,
        fontWeight: 500,
        lineHeight: 1,
        letterSpacing: mono ? "-0.01em" : "-0.02em",
        fontVariationSettings: mono ? undefined : "'opsz' 144",
        fontFeatureSettings: "'tnum' 1",
        color: "var(--dark)",
      }}>{value}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12 }}>
        <span style={{ fontSize: 13, color: "var(--muted)" }}>{unit}</span>
        {delta && (
          <span className="mono" style={{
            fontSize: 11.5,
            fontWeight: 500,
            color: delta.startsWith("−") || delta.startsWith("-") ? "var(--accent)" : "var(--success)",
          }}>{delta}</span>
        )}
      </div>
    </div>
  );
}

function StatRow() {
  return (
    <section style={{ padding: "32px 0 64px" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24 }}>
          <h3 style={{ fontSize: 24 }}>This year, in numbers</h3>
          <span className="mono" style={{ fontSize: 11, color: "var(--subtle)" }}>
            updated 2026-05-22
          </span>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}>
          <StatTile label="Shipped" value="14" unit="projects" delta="+3 yoy" />
          <StatTile label="Writing" value="22" unit="published" delta="+8 yoy" />
          <StatTile label="Miles run" value="847" unit="2026 to date" delta="+62" mono />
          <StatTile label="Coffee" value="∞" unit="cups consumed" />
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { StatTile, StatRow });
