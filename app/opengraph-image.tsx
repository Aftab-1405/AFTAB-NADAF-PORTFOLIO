import { ImageResponse } from "next/og";

export const alt =
  "Aftab Nadaf — Associate Consultant at NuSummit Cybersecurity";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: "#080b12",
        color: "#f8fafc",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          borderRadius: 999,
          background: "#1463ff",
          opacity: 0.26,
          filter: "blur(90px)",
          top: -330,
          right: -100,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 28,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          border: "1px solid rgba(255,255,255,.15)",
          borderRadius: 34,
          padding: "54px 60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 25,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#6ea1ff",
            }}
          />
          Aftab Nadaf · Associate Consultant at NuSummit Cybersecurity
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}
        >
          <div
            style={{
              fontSize: 70,
              lineHeight: 1.02,
              letterSpacing: -3.5,
              fontWeight: 700,
            }}
          >
            I build AI agents, then try to break them.
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              marginTop: 34,
              color: "#aeb9cc",
              fontSize: 24,
            }}
          >
            <span>Agent permissions</span>
            <span>·</span>
            <span>Web &amp; API security</span>
            <span>·</span>
            <span>Python automation</span>
          </div>
        </div>
      </div>
    </div>,
    size
  );
}
