import type { MetadataRoute } from "next";

import {
  siteUrl,
  indexingEnabled,
} from "@/lib/seo/site.config";

export default function robots(): MetadataRoute.Robots {
  if (!indexingEnabled) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  const privatePaths = [
    "/admin",
    "/admin/",
    "/api/",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "PerplexityBot",
        ],
        allow: "/",
        disallow: privatePaths,
      },
    ],

    ...(siteUrl
      ? {
          sitemap: `${siteUrl}/sitemap.xml`,
        }
      : {}),
  };
}
