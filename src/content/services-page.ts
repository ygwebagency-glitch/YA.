import type { InternalPageHeroData } from "@/types/internal-page";
import type { ServiceCategoryId } from "@/types/service-catalog";
import { publishedServices, serviceCategories, serviceCatalog } from "@/content/service-catalog";
import type { ServicesPageContent } from "@/types/services-page";

const categoryOrder: readonly ServiceCategoryId[] = [
  "shopify",
  "ebay",
];

export const servicesPageHero = {
  eyebrow: "SHOPIFY · EBAY E-COMMERCE",
  title: "Two marketplaces.",
  accent: "Focused e-commerce support.",
  description:
    "Explore Shopify services and eBay marketplace support. Each project begins with a clear scope and agreed deliverables.",
  actions: [
    { label: "Explore Services", href: "#service-catalog", variant: "primary" },
    { label: "Discuss Your Project", href: "/contact?mode=brief", variant: "secondary" },
  ],
} as const satisfies InternalPageHeroData;

export const serviceCategoryNavigation = categoryOrder.map(id => ({
  ...serviceCategories[id],
  services: serviceCatalog.filter(item => item.categoryId === id),
}));

export const servicesPageContent: ServicesPageContent = {
  hero: servicesPageHero,
  services: publishedServices,
};

/** Existing service pages and inquiry choices remain publication-gated. */
export function getActiveServicePages() {
  return [...publishedServices].sort((a, b) => a.order - b.order);
}

export function getServicePageBySlug(slug: string) {
  return publishedServices.find(service => service.slug === slug);
}

export function getServicePageSlug(
  categoryId: ServiceCategoryId,
  slug: string
) {
  return publishedServices.find(
    service => service.categoryId === categoryId && service.slug === slug
  );
}
