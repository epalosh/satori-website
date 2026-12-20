import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://www.satori-inference.com/", changeFrequency: "monthly", priority: 1 }];
}
