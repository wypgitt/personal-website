import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Apple touch icon: the "YP" mark with a faint dawn glow.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0907",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to top, rgba(236,184,104,0.35), rgba(11,9,7,0) 60%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            color: "#F2D49A",
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          YP
        </div>
      </div>
    ),
    { ...size }
  );
}
