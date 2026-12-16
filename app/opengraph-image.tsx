import { ImageResponse } from "next/og";

export const alt = "Kin by Voice — Knowledge is our inheritance.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const bars = Array.from({ length: 44 }, (_, i) => 20 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) * 80));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#142a31",
          color: "#f8f5ef",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 52, height: 52, borderRadius: 26, background: "#b07b3b" }} />
          <div style={{ fontSize: 26, letterSpacing: 6, fontFamily: "sans-serif", fontWeight: 700 }}>
            KIN BY VOICE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.05 }}>Knowledge is our</div>
          <div style={{ fontSize: 84, lineHeight: 1.05, color: "#d4a463", fontStyle: "italic" }}>inheritance.</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ fontSize: 26, color: "rgba(248,245,239,0.7)", fontFamily: "sans-serif" }}>
            Different journeys. Shared struggles. Collective growth.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, height: 70 }}>
            {bars.slice(0, 22).map((h, i) => (
              <div key={i} style={{ width: 5, height: `${h}%`, background: "#b07b3b", borderRadius: 3 }} />
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
