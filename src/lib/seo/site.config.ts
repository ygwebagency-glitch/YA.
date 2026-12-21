import { publishedServices } from "@/content/service-catalog";

export const siteConfig = {
  name: "Yousaf Abbas",
  brand: "YA.",
  role: "Shopify & eBay E-commerce Specialist",
  description:
    "Yousaf Abbas is a Shopify & eBay E-commerce Specialist focused on Shopify storefronts, marketplace operations and e-commerce user experience.",
  locale: "en_US",
  language: "en",
  services: publishedServices.map(service => service.title),
} as const;

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function getSiteUrl(): string | undefined {
  if (!configuredUrl) return undefined;

  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== "https:") return undefined;
    if (url.hostname === "localhost" || url.hostname === "127.0.0.1") {
      return undefined;
    }
    return url.origin;
  } catch {
    return undefined;
  }
}

export const siteUrl = getSiteUrl();

export const indexingEnabled =
  Boolean(siteUrl) &&
  process.env.SITE_INDEXABLE === "true" &&
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
