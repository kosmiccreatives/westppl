import { ImageResponse } from "next/og";
import { brandAsset } from "@/lib/brand-image";
import { site } from "@/lib/site";

export const alt = "West PPL — a private social community rooted in Miami";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await brandAsset("logo-white.png");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={logo} alt="" width={572} height={393} />
        <div style={{ width: 64, height: 3, background: "#F2BCC7", marginTop: -40 }} />
        <div
          style={{
            marginTop: 32,
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          {site.tagline}
        </div>
      </div>
    ),
    size
  );
}
