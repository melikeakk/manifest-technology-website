import { ImageResponse } from "next/og";

export const alt = "Manifest Technology — We Engineer Intelligent Solutions.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #050a1c 0%, #0a1230 55%, #1b2a5e 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 18,
              background: "linear-gradient(135deg, #2F6BFF, #7B5CFF)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="56" height="56" viewBox="0 0 48 48">
              <path d="M13 34V14.5L24 26.5L35 14.5V34" fill="none" stroke="#fff" strokeWidth="3.2" />
              <circle cx="24" cy="26.5" r="3" fill="#0A1230" stroke="#fff" strokeWidth="1.8" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>Manifest</div>
            <div style={{ fontSize: 16, letterSpacing: 6, opacity: 0.6 }}>TECHNOLOGY</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>We Engineer</div>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05, color: "#8FB0FF" }}>
            Intelligent Solutions.
          </div>
          <div style={{ marginTop: 28, fontSize: 26, opacity: 0.6 }}>
            AI · Custom Software · Automation · Digital Platforms
          </div>
        </div>
      </div>
    ),
    size,
  );
}
