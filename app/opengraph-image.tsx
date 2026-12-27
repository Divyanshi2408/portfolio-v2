import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Divyanshi Pal, Full Stack Developer";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#fafaf8", color: "#171717" }}>
      <div style={{ fontSize: 84, letterSpacing: -3 }}>Divyanshi Pal</div>
      <div style={{ fontSize: 38, color: "#2f4f9e", marginTop: 20 }}>Full Stack Developer</div>
    </div>, size);
}
