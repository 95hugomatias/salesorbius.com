import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Mesma marca orbital usada na Navbar e no Footer
function OrbitalMark({ size, faint = false }: { size: number; faint?: boolean }) {
  const line = faint ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.55)";
  const orange = faint ? "rgba(224,87,24,0.35)" : "#E05718";
  const stroke = faint ? 0.25 : 1.4;
  return (
    <svg width={size} height={size} viewBox="-18 -18 36 36">
      <ellipse cx="0" cy="0" rx="15.3" ry="6.8" fill="none" stroke={line} strokeWidth={stroke} />
      <g transform="rotate(68)">
        <path d="M -15.3 0 A 15.3 6.8 0 0 0 15.3 0" fill="none" stroke={line} strokeWidth={stroke} />
        <path d="M -15.3 0 A 15.3 6.8 0 0 1 15.3 0" fill="none" stroke={orange} strokeWidth={stroke} />
      </g>
      <circle cx="0" cy="0" r={faint ? 1 : 3.4} fill={orange} />
    </svg>
  );
}

export async function renderOgImage({ label, title }: { label: string; title: string }) {
  const [medium, bold] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/space-grotesk-latin-500-normal.woff")),
    readFile(join(process.cwd(), "src/assets/fonts/space-grotesk-latin-700-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0f1a2b",
          color: "#ffffff",
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ position: "absolute", top: 15, right: -190, display: "flex" }}>
          <OrbitalMark size={600} faint />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <OrbitalMark size={56} />
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 6 }}>SALESORBIUS</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ fontSize: 26, fontWeight: 500, color: "#E05718", marginBottom: 20 }}>
            {label}
          </div>
          <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
        </div>

        <div style={{ fontSize: 24, fontWeight: 500, color: "rgba(255,255,255,0.6)" }}>
          www.salesorbius.com
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Space Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
