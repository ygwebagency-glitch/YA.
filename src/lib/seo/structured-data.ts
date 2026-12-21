import {
  siteConfig,
  siteUrl,
} from "./site.config";

export function getHomeStructuredData() {
  const personId = siteUrl
    ? `${siteUrl}/#person`
    : undefined;

  return {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Person",
        ...(personId ? { "@id": personId } : {}),
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        description: siteConfig.description,
        ...(siteUrl ? { url: siteUrl } : {}),
        knowsAbout: [
          "Shopify",
          "Liquid",
          "React",
          "Next.js",
          "TypeScript",
          "Shopify Storefront Development",
          "Shopify Theme Optimization",
          "eBay Marketplace Services",
          "eBay Listing Optimization",
          "E-commerce UI/UX",
        ],
      },

      {
        "@type": "WebSite",
        name: siteConfig.name,
        alternateName: siteConfig.brand,
        description: siteConfig.description,
        inLanguage: siteConfig.language,

        ...(siteUrl
          ? {
              "@id": `${siteUrl}/#website`,
              url: siteUrl,
              publisher: {
                "@id": personId,
              },
            }
          : {}),
      },
    ],
  };
}

export function getServiceStructuredData(
  name: string,
  description: string,
  path: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,

    ...(siteUrl
      ? {
          url: new URL(path, siteUrl).toString(),
        }
      : {}),

    provider: {
      "@type": "Person",
      name: siteConfig.name,
      ...(siteUrl
        ? { "@id": `${siteUrl}/#person` }
        : {}),
    },
  };
}

export function getBreadcrumbStructuredData(
  items: Array<{
    name: string;
    path: string;
  }>
) {
  if (!siteUrl) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: items.map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: new URL(
          item.path,
          siteUrl
        ).toString(),
      })
    ),
  };
}
