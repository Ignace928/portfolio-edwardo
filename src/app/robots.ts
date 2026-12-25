import { MetadataRoute } from "next";
import { SITE_URL } from "@/core/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/security/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}