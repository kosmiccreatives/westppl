import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Brand image files as data URLs, for next/og ImageResponse renders. */
export async function brandAsset(file: "flamingo-white.png" | "logo-white.png") {
  const path =
    file === "logo-white.png"
      ? join(process.cwd(), "public/logo-white.png")
      : join(process.cwd(), "src/assets", file);
  const data = await readFile(path);
  return `data:image/png;base64,${data.toString("base64")}`;
}
