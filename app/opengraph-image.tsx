import { ImageResponse } from "next/og";

export const alt = "Víra, která se nebojí otázek. – Církev československá husitská";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Náhled odkazu na WhatsApp / Messenger / Facebook. Generuje se za buildu,
// takže není potřeba žádný externí obrázek. Kalich je stejný jako v Hero,
// jen s barvami napevno: ImageResponse nečte CSS proměnné.
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          backgroundColor: "#c41e1e",
          color: "#ffffff",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 108,
              lineHeight: 1,
              letterSpacing: -3,
              fontWeight: 700,
            }}
          >
            <span>Víra, která</span>
            <span>se nebojí</span>
            <span>otázek.</span>
          </div>
          <div style={{ display: "flex", marginTop: 44, fontSize: 32 }}>
            Církev československá husitská
          </div>
        </div>
        <svg width="386" height="540" viewBox="0 0 400 560">
          <circle cx="200" cy="82" r="78" fill="#f6d9d3" />
          <path d="M0 176a200 200 0 0 0 400 0Z" fill="#ffffff" />
          <path d="M48 176a152 152 0 0 0 304 0Z" fill="#4a0e1b" />
          <path d="M100 176a100 100 0 0 0 200 0Z" fill="#f6d9d3" />
          <path d="M150 176a50 50 0 0 0 100 0Z" fill="#c41e1e" />
          <rect x="172" y="376" width="56" height="60" fill="#ffffff" />
          <path d="M60 560a140 140 0 0 1 280 0Z" fill="#ffffff" />
          <path d="M108 560a92 92 0 0 1 184 0Z" fill="#4a0e1b" />
          <path d="M154 560a46 46 0 0 1 92 0Z" fill="#f6d9d3" />
        </svg>
      </div>
    ),
    size
  );
}
