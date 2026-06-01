import { ImageResponse } from "next/og";

export const alt = "Yingpeng Wang — Deep Field";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A branded "Deep Field" share card: warm dawn glow rising from the bottom
// edge, the YP / DEEP FIELD wordmark, the name, and the edge→dawn label.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0B0907",
          fontFamily: "sans-serif",
        }}
      >
        {/* warm dawn glow rising from the bottom edge */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to top, rgba(236,184,104,0.30), rgba(11,9,7,0) 48%)",
          }}
        />

        {/* wordmark */}
        <div
          style={{ display: "flex", flexDirection: "column", position: "relative" }}
        >
          <div
            style={{
              fontSize: 26,
              letterSpacing: 11,
              fontWeight: 700,
              color: "#F4EDE1",
            }}
          >
            YP
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: 7,
              color: "#A99A87",
              marginTop: 10,
            }}
          >
            DEEP FIELD
          </div>
        </div>

        {/* name + tagline */}
        <div
          style={{ display: "flex", flexDirection: "column", position: "relative" }}
        >
          <div
            style={{
              fontSize: 92,
              fontWeight: 600,
              letterSpacing: -2,
              color: "#F4EDE1",
              lineHeight: 1,
            }}
          >
            Yingpeng Wang
          </div>
          <div style={{ fontSize: 30, color: "#A99A87", marginTop: 22 }}>
            Builder. Founder. Former planetary scientist.
          </div>
        </div>

        {/* depth label */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
            fontSize: 18,
            letterSpacing: 6,
            color: "#A99A87",
          }}
        >
          <span style={{ display: "flex" }}>EDGE</span>
          <span style={{ display: "flex", color: "#ECB868" }}>
            ARRIVAL · DAWN
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
