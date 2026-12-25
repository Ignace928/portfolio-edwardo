import { MetadataRoute } from "next";
import { projets } from "@/core/data";
import { SITE_URL } from "@/core/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseURL = SITE_URL;
  const projectUrls = projets.map((projet) => ({
    url: `${baseURL}/projets/${projet.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseURL,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    ...projectUrls,
  ];
}