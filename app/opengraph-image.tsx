import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Bhavik Panchal — Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050608",
          backgroundImage:
            "radial-gradient(600px 400px at 85% 10%, rgba(65,232,255,0.10), transparent), radial-gradient(500px 400px at 10% 95%, rgba(157,140,255,0.08), transparent)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#8C96AB",
            fontSize: 26,
            letterSpacing: 6,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 9999,
                backgroundColor: "#3DFFA2",
              }}
            />
            <span>BHAVIK.OS</span>
          </div>
          <span>bhavik.id</span>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ color: "#41E8FF", fontSize: 28, letterSpacing: 8 }}>
            ~/senior-software-engineer
          </span>
          <span
            style={{
              color: "#E8EDF6",
              fontSize: 118,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.02,
            }}
          >
            BHAVIK PANCHAL
          </span>
          <span style={{ color: "#8C96AB", fontSize: 32, lineHeight: 1.4 }}>
            Enterprise WordPress · AWS & Linux infrastructure · systems built for speed
          </span>
        </div>

        {/* footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#8C96AB",
            fontSize: 24,
            letterSpacing: 3,
          }}
        >
          <span>AHMEDABAD · IN</span>
          <span style={{ color: "#3DFFA2" }}>● SYSTEM ONLINE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
