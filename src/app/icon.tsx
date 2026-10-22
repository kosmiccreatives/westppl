import { ImageResponse } from "next/og";
import { brandAsset } from "@/lib/brand-image";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const flamingo = await brandAsset("flamingo-white.png");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img src={flamingo} alt="" height={64 * 0.8} width={64 * 0.8 * 0.475} />
      </div>
    ),
    size
  );
}
