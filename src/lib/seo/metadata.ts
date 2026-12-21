import type { Metadata } from "next";

import {
  siteConfig,
  siteUrl,
  indexingEnabled,
} from "./site.config";

import {
  pageSeo,
  type PageSeo,
} from "./page-seo";

export function createPageMetadata(
  page: PageSeo
): Metadata {
  const title =
    page.path === "/"
      ? page.title
      : `${page.title} | ${siteConfig.name}`;

  const canonical = siteUrl
    ? new URL(page.path, siteUrl).toString()
    : undefined;

  return {
    title: {
      absolute: title,
    },

    description: page.description,

    applicationName: siteConfig.brand,

    authors: [
      {
        name: siteConfig.name,
        ...(siteUrl ? { url: siteUrl } : {}),
      },
    ],

    creator: siteConfig.name,

    ...(siteUrl
      ? {
          metadataBase: new URL(siteUrl),
          alternates: {
            canonical,
          },
        }
      : {}),

    robots: {
      index: indexingEnabled,
      follow: indexingEnabled,

      googleBot: {
        index: indexingEnabled,
        follow: indexingEnabled,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title,
      description: page.description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      ...(canonical ? { url: canonical } : {}),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
    },
  };
}

export const rootMetadata =
  createPageMetadata(pageSeo.home);
