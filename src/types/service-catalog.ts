import type { ServiceDetailContent } from "@/types/service-detail";

export type ServiceCategoryId =
  | "shopify"
  | "ebay";

export type ServicePublicationState =
  | "published"
  | "owner-review";

export type ServiceSlug =
  | "shopify-store-development"
  | "shopify-store-redesign"
  | "custom-shopify-theme-development"
  | "shopify-product-page-optimization"
  | "shopify-speed-optimization"
  | "shopify-conversion-optimization"
  | "shopify-store-management"
  | "ebay-account-management"
  | "ebay-store-optimization"
  | "ebay-product-research"
  | "ebay-competitor-research"
  | "ebay-seo-listing-optimization"
  | "ebay-html-listing-descriptions"
  | "ebay-listing-management"
  | "ebay-inventory-management"
  | "ebay-promoted-listings-management"
  | "ebay-order-management"
  | "ebay-seller-performance-support"
  | "ebay-dropshipping-consulting"
  | "custom-responsive-websites"
  | "technical-seo"
  | "speed-ui-ux-optimization";

export type ServiceIcon =
  | "store"
  | "code"
  | "responsive"
  | "performance";

export interface ServiceCategoryFAQ {
  question: string;
  answer: string;
}

export interface ServiceCategoryDefinition {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  landingPath: string;
  portfolioCategory: ServiceCategoryId;
  contactPath: string;
  searchTerms: readonly string[];
  landing: {
    eyebrow: string;
    title: string;
    accent: string;
    introduction: string;
    audience: string;
    focusIntro: string;
    focusPoints: readonly string[];
    benefits: readonly {
      title: string;
      description: string;
    }[];
    process: readonly {
      title: string;
      description: string;
    }[];
    visualLabel: string;
    visualNote: string;
  };
  faqs: readonly ServiceCategoryFAQ[];
}

export interface ServiceCatalogImage {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  illustrative: boolean;
  temporary: boolean;
}

export interface ServiceCatalogEntry {
  id: string;
  number: string;
  slug: ServiceSlug;
  categoryId: ServiceCategoryId;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  audience: string;
  requirement: string;
  deliverables: readonly string[];
  benefits: readonly string[];
  technologies: readonly string[];
  icon: ServiceIcon;
  image: ServiceCatalogImage;
  pricing: {
    mode: "quote" | "fixed" | "starting-from";
    amount: number | null;
    currency: string | null;
  };
  publicationState: ServicePublicationState;
  enabled: boolean;
  order: number;
  href: string;
  contactPath: string;
  searchTerms: readonly string[];
  searchQuestions: readonly string[];
  detail?: ServiceDetailContent;
}

export type ServicePageSlug = ServiceSlug;

export type ServiceMetadata = {
  title: string;
  description: string;
  path: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  searchQuestions: string[];
};
