import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/events", "/apply", "/privacy", "/terms"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "/events" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
