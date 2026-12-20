import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";
import { PERSONAL_DATA } from "@/data/resume-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PERSONAL_DATA.works.map((work) => ({
    url: `${BASE_URL}/projects/${work.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
