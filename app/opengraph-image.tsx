import { ImageResponse } from "next/og";

export const alt = "Limitless: Your Business Made Simple.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F6F4F1",
          color: "#0B0B0A",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>Limitless</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1.05, maxWidth: 1000 }}>
            Your Business Made Simple.
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#4C4B48", marginTop: 28 }}>Reviews, calls and your website, handled</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#C2997A" }}>Free audit</div>
      </div>
    ),
    { ...size },
  );
}
