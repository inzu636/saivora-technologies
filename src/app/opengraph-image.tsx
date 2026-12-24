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
            "radial-gradient(circle at 80% 18%, rgba(99,102,241,0.32), transparent 45%), radial-gradient(circle at 85% 80%, rgba(56,189,248,0.22), transparent 48%), #080D1B",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #38BDF8 0%, #6366F1 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
              fontWeight: 800,
              color: "#080D1B",
            }}
          >
            S
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "4px" }}>
              SAIVORA
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "5px", color: "#94A3B8" }}>
              TECHNOLOGIES
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#38BDF8",
              marginBottom: "20px",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div style={{ fontSize: "54px", fontWeight: 700, lineHeight: 1.1 }}>
            Engineering Digital Solutions That Move Businesses Forward.
          </div>
          <div style={{ fontSize: "22px", color: "#94A3B8", marginTop: "24px", lineHeight: 1.45 }}>
            Custom software, modern web applications, intelligent automation, and scalable technology solutions.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94A3B8",
          }}
        >
          <span>Software Engineering • Web &amp; Mobile • AI Automation</span>
          <span style={{ color: "#38BDF8", fontWeight: 700 }}>SAIVORA TECHNOLOGIES</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
