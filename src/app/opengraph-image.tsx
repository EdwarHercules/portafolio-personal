import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Edwar Hércules — Full Stack Developer & Ingeniero Eléctrico";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1a1a2e 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Badge disponible */}
        <div
          style={{
            background: "rgba(0, 212, 255, 0.1)",
            border: "1px solid rgba(0, 212, 255, 0.3)",
            color: "#00d4ff",
            borderRadius: "9999px",
            padding: "6px 20px",
            fontSize: "16px",
            fontWeight: 600,
            marginBottom: "24px",
            display: "flex",
          }}
        >
          👋 Disponible para proyectos
        </div>

        {/* Nombre */}
        <div
          style={{
            fontSize: "72px",
            fontWeight: 800,
            color: "white",
            lineHeight: 1.1,
            marginBottom: "16px",
            display: "flex",
          }}
        >
          Edwar Hércules
        </div>

        {/* Título */}
        <div
          style={{
            fontSize: "32px",
            color: "#00d4ff",
            fontWeight: 600,
            marginBottom: "32px",
            display: "flex",
          }}
        >
          Full Stack Developer & Ingeniero Eléctrico
        </div>

        {/* Tags de tecnologías */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {["Java", "Spring Boot", "React", "Next.js", "Docker", "Google Cloud"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#94a3b8",
                  borderRadius: "8px",
                  padding: "8px 16px",
                  fontSize: "18px",
                  display: "flex",
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>

        {/* URL del sitio abajo a la derecha */}
        <div
          style={{
            position: "absolute",
            bottom: "60px",
            right: "80px",
            color: "#475569",
            fontSize: "20px",
            display: "flex",
          }}
        >
          edwarhercules.site
        </div>
      </div>
    ),
    { ...size }
  );
}
