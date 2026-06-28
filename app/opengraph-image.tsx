import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 15% 20%, #15966e 0%, transparent 45%), radial-gradient(circle at 85% 15%, rgba(201,162,39,0.45) 0%, transparent 40%), radial-gradient(circle at 80% 90%, #0f7556 0%, transparent 50%), #073b30",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "rgba(201,162,39,0.18)",
              border: "2px solid rgba(230,198,95,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
              color: "#e6c65f",
            }}
          >
            M
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>Midas</span>
            <span style={{ fontSize: 18, letterSpacing: 6, color: "#e6c65f" }}>
              TRAVEL &amp; TOURS
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ fontSize: 28, color: "#e6c65f", fontWeight: 600 }}>
            Pakistan&apos;s trusted travel partner since 2009
          </span>
          <span style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>
            Hajj, Umrah &amp; International Tours
          </span>
          <span style={{ fontSize: 30, color: "rgba(255,255,255,0.82)", marginTop: 8 }}>
            Dubai · Thailand · Azerbaijan · Türkiye
          </span>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["IATA Certified", "Govt. Approved", "25,000+ Travellers"].map((t) => (
            <span
              key={t}
              style={{
                fontSize: 22,
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.10)",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
