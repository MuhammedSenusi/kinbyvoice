import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/episodes", "/segments", "/community", "/guest", "/contact"];
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    lastModified: new Date(),
    changeFrequency: r === "/episodes" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
