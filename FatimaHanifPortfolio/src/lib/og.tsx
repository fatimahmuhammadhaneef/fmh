/** Shared Open Graph frame (1200×630). Palette-only; Satori needs explicit flex on multi-child divs. */

export const ogSize = { width: 1200, height: 630 };

const c = {
  ink: "#142B2F",
  teal: "#117480",
  clay: "#EC7E4A",
  sage: "#97D8C6",
  cream: "#FBF8F1",
};

export function OgFrame({
  kicker,
  title,
  subtitle,
  chips = [],
}: {
  kicker: string;
  title: string;
  subtitle: string;
  chips?: string[];
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: c.ink,
        color: c.cream,
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", width: 22, height: 22, borderRadius: 999, background: c.clay }} />
        <div style={{ display: "flex", fontSize: 24, color: c.sage, letterSpacing: 4, textTransform: "uppercase" }}>
          {kicker}
        </div>
        <div style={{ display: "flex", flex: 1, height: 2, background: c.teal }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 34, lineHeight: 1.3, color: c.cream, opacity: 0.8, maxWidth: 980 }}>
          {subtitle}
        </div>
        {chips.length ? (
          <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
            {chips.map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  fontSize: 22,
                  padding: "6px 16px",
                  borderRadius: 999,
                  background: "rgba(151,216,198,0.14)",
                  color: c.sage,
                }}
              >
                {chip}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", width: 18, height: 18, borderRadius: 999, background: c.cream }} />
          <div style={{ display: "flex", width: 18, height: 18, borderRadius: 999, background: c.sage }} />
          <div style={{ display: "flex", width: 18, height: 18, borderRadius: 999, background: c.clay }} />
          <div style={{ display: "flex", fontSize: 28, marginLeft: 8 }}>Fatima Muhammad Hanif</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: c.sage }}>MERN Stack · Agentic AI</div>
      </div>
    </div>
  );
}
