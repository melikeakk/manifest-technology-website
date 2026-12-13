import { ImageResponse } from "next/og";
import { LOGO_DIAMOND, LOGO_SUB, LOGO_SUB_TRANSFORM, LOGO_VIEWBOX, LOGO_WORD } from "@/components/brand/logo-paths";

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
        <svg width="330" height="108" viewBox={LOGO_VIEWBOX}>
          <defs>
            <linearGradient id="d" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2F6BFF" />
              <stop offset="1" stopColor="#7B5CFF" />
            </linearGradient>
          </defs>
          <path d={LOGO_WORD} fill="#FFFFFF" />
          <path d={LOGO_DIAMOND} fill="url(#d)" />
          <g transform={LOGO_SUB_TRANSFORM}>
            <path d={LOGO_SUB} fill="rgba(255,255,255,0.6)" />
          </g>
        </svg>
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
