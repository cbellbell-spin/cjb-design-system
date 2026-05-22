/* Footer */

function Footer() {
  return (
    <footer style={{ padding: "64px 0 32px", borderTop: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr 1fr 1fr",
          gap: 32,
        }}>
          <div>
            <Wordmark size={22} />
            <p style={{ marginTop: 14, fontSize: 14, color: "var(--muted)", maxWidth: 280 }}>
              Product strategy & solo development. Based in Brooklyn, NY —
              on a trail somewhere on weekends.
            </p>
          </div>
          {[
            { h: "Work", links: ["Selected projects", "Workout Tracker", "Writing", "Now"] },
            { h: "Elsewhere", links: ["GitHub", "Read.cv", "LinkedIn", "RSS"] },
            { h: "Contact", links: ["hello@chrisjbell.com", "Schedule a call", "Newsletter"] },
          ].map(col => (
            <div key={col.h}>
              <div className="eyebrow" style={{ marginBottom: 14 }}>{col.h}</div>
              {col.links.map(l => (
                <a key={l} href="#" style={{
                  display: "block",
                  fontSize: 14,
                  color: "var(--dark)",
                  textDecoration: "none",
                  marginBottom: 8,
                }}>{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 48,
          paddingTop: 20,
          borderTop: "1px solid var(--border-soft)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11.5,
          color: "var(--subtle)",
        }}>
          <span>© 2026 Chris J. Bell</span>
          <span style={{ display: "flex", gap: 18 }}>
            <span>v2.0</span>
            <span>last commit · 5 days ago</span>
            <span>built solo</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Footer });
