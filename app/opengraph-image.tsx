import { ImageResponse } from "next/og";

export const alt = "Plainform — Skincare with the numbers on the label";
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
          background: "#f3f0ea",
          color: "#151515",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="13" fill="none" stroke="#151515" strokeWidth="2.4" />
            <path d="M3.35 19 A13 13 0 0 0 28.65 19 Z" fill="#151515" />
          </svg>
          <span style={{ fontSize: 44, letterSpacing: -1.5 }}>plainform</span>
        </div>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1, letterSpacing: -3, maxWidth: 980 }}>
          Skincare with the numbers on the label.
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 26, color: "#5c5850" }}>
          <span>F02 NIACINAMIDE 5.0%</span>
          <span style={{ color: "#d9542c" }}>●</span>
          <span>pH 6.0</span>
          <span style={{ color: "#d9542c" }}>●</span>
          <span>BATCH 2611-B</span>
        </div>
      </div>
    ),
    size,
  );
}
