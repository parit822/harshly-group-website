import type { MetadataRoute } from "next";
import { BUSINESSES } from "@/data/businesses";

const baseUrl = "https://harshlygroup.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const businessPages = BUSINESSES.map((business) => ({
    url: `${baseUrl}/businesses/${business.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },

    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },

    ...businessPages,
  ];
}