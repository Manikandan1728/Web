import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

const routes = [
  "/",
  "/humidification/",
  "/ro-plants/",
  "/gallery/",
  "/contact/",
  "/legal/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const lastModified = new Date("2026-12-12T00:00:00.000Z");

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority:
      route === "/"
        ? 1
        : route === "/humidification/" || route === "/ro-plants/"
          ? 0.9
          : 0.75,
  }));
}
