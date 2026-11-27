import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "center", background: "#faf9f6", color: "#171717", padding: 86,
        borderLeft: "14px solid #242423",
      }}>
        <span style={{ color: "#242423", fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>{site.reach}</span>
        <span style={{ fontSize: 105, fontWeight: 700, letterSpacing: -7, marginTop: 22 }}>{site.name}</span>
        <span style={{ borderTop: "2px solid #dfddd6", paddingTop: 25, marginTop: 22, fontSize: 42 }}>{site.title}</span>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
