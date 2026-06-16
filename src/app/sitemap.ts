import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const routes = ["/", "/etlap", "/kapcsolat", "/adatvedelem", "/aszf"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
