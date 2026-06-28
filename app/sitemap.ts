import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1, freq: "weekly" as const },
    { path: "/hajj-umrah", priority: 0.9, freq: "weekly" as const },
    { path: "/tours", priority: 0.9, freq: "weekly" as const },
    { path: "/contact", priority: 0.7, freq: "monthly" as const },
  ];
  return routes.map((r) => ({
    url: `${siteConfig.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
