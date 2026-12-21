import type {
  InternalPageHeroData,
} from "@/types/internal-page";

export const faqPageHero = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS",

  title: "Good questions.",

  accent: "Clear answers.",

  description:
    "Find answers about Shopify storefronts, eBay marketplace support, project scope, pricing and timelines.",

  actions: [
    {
      label: "Explore Questions",
      href: "#faq-explorer",
      variant: "primary",
    },
    {
      label: "Explore Services",
      href: "/services",
      variant: "secondary",
    },
  ],
} as const satisfies InternalPageHeroData;

export const faqCategoryLabels: Record<
  string,
  string
> = {
  shopify: "Shopify Services",
  ebay: "eBay Services",
  pricing: "Pricing and Packages",
  process: "Project Process",
  support: "Communication and Support",
};

export function getFAQCategoryLabel(
  category: string
): string {
  return (
    faqCategoryLabels[category] ??
    category.charAt(0).toUpperCase() +
      category.slice(1)
  );
}
