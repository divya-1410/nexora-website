import { ImageResponse } from "next/og";
export const alt = "NEXORA: Dialogue with Purpose. Leadership with Impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 50% 30%, #14275a, #060b1c 70%)", color: "#f3ecdc" }}>
        <div style={{ fontSize: 190, letterSpacing: 14, fontFamily: "Georgia, serif" }}>NEXORA</div>
        <div style={{ fontSize: 38, color: "#c9a96a", marginTop: 8, fontStyle: "italic", fontFamily: "Georgia, serif" }}>Dialogue with Purpose. Leadership with Impact.</div>
        <div style={{ fontSize: 26, marginTop: 36, opacity: 0.7 }}>Online Model United Nations</div>
      </div>
    ),
    size
  );
}
