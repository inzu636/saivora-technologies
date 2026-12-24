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
          background: "#080D1B",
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
            background: "linear-gradient(135deg, #38BDF8 0%, #6366F1 100%)",
            color: "#080D1B",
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
