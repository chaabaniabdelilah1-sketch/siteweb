import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "NexaFlow — CRM, ERP, E-commerce";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 50%, #0f172a 100%)",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>
          NexaFlow
        </div>
        <div style={{ fontSize: 34, color: "rgba(255,255,255,0.92)", marginTop: 16, fontWeight: 600 }}>
          CRM · ERP · E-commerce
        </div>
        <div style={{ fontSize: 22, color: "rgba(255,255,255,0.7)", marginTop: 20, maxWidth: 720 }}>
          Solutions digitales sur mesure pour PME et ETI
        </div>
      </div>
    ),
    { ...size },
  );
}
