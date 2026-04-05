import type { MetadataRoute } from "next";
import { articles } from "./blog/page";

const BASE = "https://riad-conciergerie.ma";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE, priority: 1.0 },
    { url: `${BASE}/a-propos`, priority: 0.8 },
    { url: `${BASE}/nos-services`, priority: 0.9 },
    { url: `${BASE}/blog`, priority: 0.8 },
    { url: `${BASE}/contact`, priority: 0.9 },
  ].map(p => ({
    ...p,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
  }));

  const blogPages = articles.map(a => ({
    url: `${BASE}/blog/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}
