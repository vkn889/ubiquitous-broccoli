import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const alt = `${siteConfig.name} | ${siteConfig.titleRoles}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CELLS = [
  { c: "#ff5b2e", x: 760, y: 120, r: 150 },
  { c: "#3d7bff", x: 1010, y: 90, r: 95 },
  { c: "#ffc22c", x: 960, y: 330, r: 120 },
  { c: "#8b5cf6", x: 740, y: 400, r: 80 },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          position: "relative",
          background: "#f3f0e8",
          padding: "64px",
          fontFamily: "serif",
          color: "#141311",
        }}
      >
        {CELLS.map((cell) => (
          <div
            key={cell.c}
            style={{
              position: "absolute",
              left: cell.x - cell.r,
              top: cell.y - cell.r + 60,
              width: cell.r * 2,
              height: cell.r * 2,
              borderRadius: "50%",
              background: cell.c,
            }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
          <div style={{ display: "flex", fontFamily: "monospace", fontSize: 20, letterSpacing: 4, opacity: 0.6 }}>
            SPECIMEN NO. 001 / {siteConfig.url.replace("https://", "").toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 130, lineHeight: 0.9, letterSpacing: -4 }}>Viraat</div>
            <div style={{ display: "flex", fontSize: 130, lineHeight: 0.9, letterSpacing: -4, fontStyle: "italic" }}>
              Nellutla
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 30, fontFamily: "sans-serif", opacity: 0.7 }}>
              Startups, research, websites and games.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
