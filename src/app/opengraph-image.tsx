import { ImageResponse } from "next/og";
import { BASE_URL, PUBLIC_TITLE } from "@/lib/constants";

export const runtime = "nodejs";

export const alt = `Saikiran Nannapaneni — ${PUBLIC_TITLE}`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  const displayHost = BASE_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#07080a",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(201, 58, 42, 0.22) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(239, 68, 68, 0.14) 0%, transparent 40%)",
          padding: "60px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#ffffff",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "#c93a2a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              SN
            </div>
            <span
              style={{
                fontSize: "20px",
                letterSpacing: "4px",
                fontWeight: 700,
                color: "#e2e8f0",
                textTransform: "uppercase",
              }}
            >
              SAIKIRAN NANNAPANENI
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "9999px",
              border: "1px solid rgba(16, 185, 129, 0.45)",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              fontSize: "14px",
              color: "#6ee7b7",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Open for roles &amp; client projects
          </div>
        </div>

        {/* Central Heading (flex-wrap so Satori handles multiple child nodes cleanly) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              gap: "14px",
            }}
          >
            <span>Software Engineer:</span>
            <span style={{ color: "#f87171" }}>
              Java/Spring Boot, Shopify &amp; AI tooling
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#cbd5e1",
              lineHeight: 1.4,
              fontWeight: 400,
            }}
          >
            Backend microservices, high-speed Shopify storefronts, and full-stack web apps from New Delhi, India.
          </div>
        </div>

        {/* Bottom tags */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Java & Spring Boot", "Shopify Liquid", "React / Next.js", "AI / MCP Tooling"].map(
              (pill) => (
                <div
                  key={pill}
                  style={{
                    display: "flex",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#e2e8f0",
                  }}
                >
                  {pill}
                </div>
              )
            )}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "16px",
              color: "#94a3b8",
            }}
          >
            {displayHost}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
