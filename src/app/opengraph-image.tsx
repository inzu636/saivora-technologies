import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.companyName} – ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 85% 20%, rgba(18,175,165,0.28), transparent 45%), radial-gradient(circle at 80% 80%, rgba(113,97,217,0.32), transparent 45%), #14243A",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #12AFA5 0%, #2864DC 52%, #7161D9 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            S
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "4px" }}>
              SAIVORA
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "5px", color: "#9FB3C8" }}>
              TECHNOLOGIES
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "820px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#12AFA5",
              marginBottom: "20px",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.1 }}>
            Transforming Ideas Into Digital Reality.
          </div>
          <div style={{ fontSize: "24px", color: "#CBD5E1", marginTop: "24px", lineHeight: 1.45 }}>
            Modern websites, custom software, web applications, business automation &amp; AI integration.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9FB3C8",
          }}
        >
          <span>IT Services • Software Development • Digital Solutions</span>
          <span style={{ color: "#12AFA5", fontWeight: 700 }}>SAIVORA TECHNOLOGIES</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
