import { ImageResponse } from "next/og";

export const alt =
  "Aftab Nadaf, Associate Consultant at NuSummit Cybersecurity: application and AI security";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#12303f",
        color: "#eef5f8",
        padding: "72px 80px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>
        Aftab Nadaf
      </div>
      <div
        style={{
          display: "flex",
          maxWidth: 980,
          fontSize: 76,
          lineHeight: 1.08,
          letterSpacing: -2.5,
          fontWeight: 700,
        }}
      >
        I build AI agents, break them, then fix what I find.
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#a9c0cb" }}>
        Application and AI security at NuSummit Cybersecurity
      </div>
    </div>,
    size
  );
}
