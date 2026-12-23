import { ImageResponse } from "next/og";
export const alt = "Aman Patel · Data Science, Analytics & Technology";
export const size = { width: 1200, height: 630 };
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "radial-gradient(circle at 80% 50%,#16335a,#080a0f 60%)",
        color: "white",
        alignItems: "center",
        padding: 80,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ color: "#54d6d0", fontSize: 30 }}>
          PURDUE UNIVERSITY
        </span>
        <span style={{ fontSize: 112, letterSpacing: -6, marginTop: 24 }}>
          Aman Patel.
        </span>
        <span style={{ fontSize: 32, color: "#bed1ff" }}>
          Data Science, Analytics & Technology
        </span>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: 60,
          width: 390,
          height: 390,
        }}
      >
        {Array.from({ length: 180 }, (_, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: 190 + Math.cos(i * 2.4) * Math.sqrt(i) * 14,
              top: 190 + Math.sin(i * 2.4) * Math.sqrt(i) * 14,
              width: 5 + (i % 7),
              height: 5 + (i % 7),
              borderRadius: 20,
              background: i % 3 ? "#5b8cff" : "#54d6d0",
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
