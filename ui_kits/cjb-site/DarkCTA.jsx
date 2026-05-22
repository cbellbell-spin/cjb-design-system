/* DarkCTA — dark section pitching the Workout Tracker */

function DarkCTA() {
  return (
    <section id="tracker" className="dark-section" style={{
      background: "var(--dark)",
      color: "var(--bg)",
      padding: "96px 0",
    }}>
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr",
        gap: 48,
        alignItems: "center",
      }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--accent)", marginBottom: 20 }}>
            Workout Tracker — currently in beta
          </div>
          <h2 style={{
            fontSize: 48,
            color: "var(--bg)",
            fontVariationSettings: "'opsz' 144",
            maxWidth: 560,
            marginBottom: 20,
          }}>
            A training journal that learns from your week.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "#b9a8aa", maxWidth: 520, marginBottom: 32 }}>
            Plan a block. Log how it actually went. The tracker rewrites next
            week based on how you felt, what you missed, and where you're
            trending — so the plan stays honest.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#" className="btn btn-primary">
              Try the beta <IconArrowRight />
            </a>
            <a href="#" className="btn btn-ghost">How it works</a>
          </div>
        </div>
        <div style={{
          paddingLeft: 48,
          borderLeft: "1px solid var(--muted-dark)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 28,
        }}>
          {[
            { lbl: "Active users", val: "480" },
            { lbl: "Sessions logged", val: "12k" },
            { lbl: "Avg. adherence", val: "87%" },
            { lbl: "PR's logged", val: "218" },
          ].map(s => (
            <div key={s.lbl}>
              <div className="eyebrow" style={{ color: "#b9a8aa", marginBottom: 6 }}>{s.lbl}</div>
              <div style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: 36,
                fontWeight: 500,
                color: "var(--bg)",
                letterSpacing: "-0.02em",
                lineHeight: 1,
                fontVariationSettings: "'opsz' 96",
                fontFeatureSettings: "'tnum' 1",
              }}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { DarkCTA });
