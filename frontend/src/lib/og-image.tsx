import { ImageResponse } from "next/og";

export const OG_ALT =
  "Mohamed Asif A - Python Django Full Stack Developer";
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png" as const;

const TECH = ["Django", "React", "Next.js", "PostgreSQL", "AI"];

export function createSocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "linear-gradient(135deg, #0a0f1e 0%, #180b32 55%, #07211c 100%)",
          color: "#f9fafb",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 24,
            letterSpacing: 6,
            color: "#a78bfa",
          }}
        >
          &lt; ASIF.DEV /&gt;
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 28 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            Mohamed Asif A
          </div>
          <div style={{ fontSize: 34, color: "#34d399", marginTop: 18 }}>
            Python Django Full Stack Developer
          </div>
        </div>

        <div style={{ display: "flex", marginTop: 52 }}>
          {TECH.map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                marginRight: 16,
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(167,139,250,0.45)",
                background: "rgba(124,58,237,0.16)",
                color: "#c4b5fd",
                fontSize: 24,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
