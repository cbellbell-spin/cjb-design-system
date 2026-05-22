/* Hero — large Fraunces display heading, DM Sans subhead, two CTAs */

function Hero() {
  return (
    <section style={{ padding: "96px 0 64px" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{
            width: 8, height: 8, borderRadius: 999, background: "var(--success)",
          }} />
          <span className="eyebrow" style={{ color: "var(--success)" }}>Open to work · Q3 2026</span>
        </div>
        <h1 style={{
          fontSize: "clamp(3rem, 6vw, 4.5rem)",
          fontVariationSettings: "'opsz' 144",
          maxWidth: 920,
          marginBottom: 28,
        }}>
          Senior product leader and solo developer, building tools that don't
          waste the time of the people using them.
        </h1>
        <p style={{
          fontSize: 19,
          lineHeight: 1.55,
          color: "var(--muted-dark)",
          maxWidth: 640,
          marginBottom: 36,
        }}>
          I help product teams ship things that matter, and on the side I build
          the <strong style={{ color: "var(--dark)", fontWeight: 600 }}>Workout Tracker</strong> —
          a journal that learns from your week.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="#work" className="btn btn-primary">
            See selected work <IconArrowRight />
          </a>
          <a href="#tracker" className="btn btn-ghost">Visit Workout Tracker</a>
        </div>

        <div style={{
          marginTop: 80,
          display: "grid",
          gridTemplateColumns: "auto 1fr auto 1fr auto 1fr",
          alignItems: "center",
          gap: 16,
          paddingTop: 24,
          borderTop: "1px solid var(--border)",
          fontSize: 13,
          color: "var(--muted)",
        }}>
          <span className="eyebrow">Now</span>
          <span style={{ color: "var(--dark)" }}>Workout Tracker · marathon block planner</span>
          <span className="eyebrow">Last shipped</span>
          <span style={{ color: "var(--dark)" }}>Strategy reviews template</span>
          <span className="eyebrow">Writing</span>
          <span style={{ color: "var(--dark)" }}>On building things alone</span>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero });
