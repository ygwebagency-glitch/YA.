export type PlatformWorkflowIcon =
  | "research"
  | "listing"
  | "store"
  | "monitoring"
  | "structure"
  | "responsive"
  | "product"
  | "performance";

export interface PlatformWorkflowStep {
  number: string;
  title: string;
  description: string;
  icon: PlatformWorkflowIcon;
}

export const platformWorkflowPreviews = {
  shopify: [
    {
      number: "01",
      title: "Theme Structure",
      description: "Plan sections and templates around the storefront.",
      icon: "structure",
    },
    {
      number: "02",
      title: "Responsive Storefront",
      description: "Support a clear shopping experience across screens.",
      icon: "responsive",
    },
    {
      number: "03",
      title: "Product Experience",
      description: "Organize product details and key interactions.",
      icon: "product",
    },
    {
      number: "04",
      title: "Review & Optimization",
      description: "Check usability and performance within scope.",
      icon: "performance",
    },
  ],
  ebay: [
    {
      number: "01",
      title: "Product & Market Research",
      description: "Demand and competitor analysis.",
      icon: "research",
    },
    {
      number: "02",
      title: "SEO Listing Optimization",
      description: "Titles, descriptions and item specifics.",
      icon: "listing",
    },
    {
      number: "03",
      title: "Store & Account Management",
      description: "Inventory, orders and seller operations.",
      icon: "store",
    },
    {
      number: "04",
      title: "Performance Monitoring",
      description: "Listing insights and improvement opportunities.",
      icon: "monitoring",
    },
  ],
} as const satisfies Record<"shopify" | "ebay", readonly PlatformWorkflowStep[]>;
