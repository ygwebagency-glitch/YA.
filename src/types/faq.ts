export type FAQCategory =
  | "shopify"
  | "ebay"
  | "pricing"
  | "process"
  | "support";

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  featured: boolean;
  enabled: boolean;
  order: number;
}
