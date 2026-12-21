import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#14243A",
          borderRadius: "36px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "110px",
            height: "110px",
            borderRadius: "28px",
            background: "linear-gradient(135deg, #12AFA5 0%, #2864DC 52%, #7161D9 100%)",
            color: "#FFFFFF",
            fontSize: "68px",
            fontWeight: 800,
            letterSpacing: "-0.04em",
          }}
        >
          S
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
