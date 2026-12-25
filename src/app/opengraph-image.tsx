import { ImageResponse } from "next/og";
import { data } from "@/lib/data";

export const alt = `${data.name}, ${data.title}`;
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
          justifyContent: "center",
          padding: "0 96px",
          background: "#09090B",
          backgroundImage:
            "linear-gradient(#17171B 1px, transparent 1px), linear-gradient(90deg, #17171B 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      >
        <div style={{ fontSize: 28, color: "#9AA4FF", fontFamily: "monospace" }}>afaq.ali</div>
        <div style={{ fontSize: 96, fontWeight: 700, color: "#FAFAFA", letterSpacing: -4, marginTop: 24 }}>
          {data.name}
        </div>
        <div style={{ display: "flex", fontSize: 44, color: "#A1A1AA", marginTop: 8 }}>
          {`${data.title} · ${data.location}`}
        </div>
      </div>
    ),
    size,
  );
}
