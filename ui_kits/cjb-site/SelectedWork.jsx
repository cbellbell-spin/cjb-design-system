/* Selected Work — three editorial feature cards */

function WorkCard({ eyebrow, title, body, link, icon }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a href="#"
       onMouseEnter={() => setHover(true)}
       onMouseLeave={() => setHover(false)}
       style={{
         display: "block",
         background: "var(--surface)",
         border: "1px solid var(--border-soft)",
         borderRadius: 6,
         padding: 28,
         textDecoration: "none",
         color: "var(--dark)",
         boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)",
         transform: hover ? "translateY(-2px)" : "none",
         transition: "box-shadow 240ms var(--ease), transform 240ms var(--ease)",
         height: "100%",
       }}>
      <div style={{
        width: 36, height: 36, borderRadius: 6,
        background: "rgba(201,91,31,0.10)", color: "var(--accent)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 24,
      }}>{icon}</div>
      <div className="eyebrow" style={{ marginBottom: 8 }}>{eyebrow}</div>
      <h3 style={{ fontSize: 22, marginBottom: 10, fontVariationSettings: "'opsz' 48" }}>{title}</h3>
      <p style={{ color: "var(--muted)", fontSize: 14.5, lineHeight: 1.55, marginBottom: 20 }}>
        {body}
      </p>
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        color: "var(--accent)", fontSize: 13, fontWeight: 500,
      }}>
        {link} <IconArrowUpRight size={14} />
      </span>
    </a>
  );
}

function SelectedWork() {
  const items = [
    {
      eyebrow: "Product · 2024 → present",
      title: "Workout Tracker",
      body: "A training journal that adjusts next week's plan from how this week actually went. Web app, log a session in under 30 seconds.",
      link: "Read the case study",
      icon: <IconActivity size={20} />,
    },
    {
      eyebrow: "Strategy · 2023",
      title: "Strategy review template",
      body: "An open-source product strategy doc and review cadence used by 600+ PMs across small teams.",
      link: "Download the template",
      icon: <IconCompass size={20} />,
    },
    {
      eyebrow: "Tooling · 2025",
      title: "Inline review",
      body: "Lightweight code-review tool for solo developers — diffs in your terminal, threads in your inbox.",
      link: "See the project",
      icon: <IconFile size={20} />,
    },
  ];
  return (
    <section id="work" style={{ padding: "64px 0" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 36 }}>
          <h2 style={{ fontSize: 36 }}>Selected work</h2>
          <a href="#" style={{
            fontSize: 13, color: "var(--muted-dark)", fontWeight: 500,
            display: "inline-flex", alignItems: "center", gap: 6,
            textDecoration: "none",
          }}>
            All projects <IconArrowRight size={14} />
          </a>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}>
          {items.map(it => <WorkCard key={it.title} {...it} />)}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { WorkCard, SelectedWork });
