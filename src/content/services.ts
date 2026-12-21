import type { ServiceCatalogEntry } from "@/types/service-catalog";
import type { ServiceItem, ServicesContentData } from "@/types/services";
import { getServiceBySlug as getCatalogService, publishedServices } from "@/content/service-catalog";

function toHomepageService(service: ServiceCatalogEntry): ServiceItem | null {
  if (!service.image.src) return null;

  return {
    id: service.id,
    number: service.number,
    slug: service.slug,
    title: service.title,
    shortTitle: service.shortTitle,
    category: service.category,
    description: service.description,
    icon: service.icon,
    image: {
      src: service.image.src,
      alt: service.image.alt,
      width: service.image.width,
      height: service.image.height,
      temporary: service.image.temporary,
    },
    features: [...service.deliverables],
    technologies: [...service.technologies],
    href: service.href,
    enabled: service.enabled,
    order: service.order,
  };
}

export const servicesContent: ServicesContentData = {
  eyebrow: "02 / E-COMMERCE SERVICES",
  heading: {
    firstLine: "Shopify and eBay.",
    accent: "Thoughtful e-commerce.",
  },
  description:
    "Explore Shopify storefront services and eBay marketplace support, with project scope and availability confirmed for each engagement.",
  action: {
    label: "Explore all services",
    href: "/services",
  },
  services: publishedServices
    .map(toHomepageService)
    .filter((service): service is ServiceItem => service !== null),
};

export function getActiveServices(): ServiceItem[] {
  return [...servicesContent.services].sort((a, b) => a.order - b.order);
}

/** Backward-compatible lookup; returns only services approved for publication. */
export function getServiceBySlug(slug: string): ServiceItem | undefined {
  const catalogService = getCatalogService(slug);
  if (!catalogService || !catalogService.enabled) return undefined;
  return toHomepageService(catalogService) ?? undefined;
}
