import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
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
          padding: 80,
          background: "#2a1340",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 40 }}>
          <span>Research</span>
          <span style={{ color: "#f97316" }}>Guide</span>
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15 }}>{site.title}</div>
      </div>
    ),
    size,
  );
}
