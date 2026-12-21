import type {
  SkillCategory,
} from "@/types/skills";
import type { SkillsPracticeCategory } from "@/types/skills";

export const skillsPractice: readonly SkillsPracticeCategory[] = [
  {
    id: "shopify",
    label: "01 / SHOPIFY PRACTICE",
    title: "Storefront and theme capabilities.",
    introduction: "Practical Shopify work spans store setup, theme changes and ongoing refinement of product journeys.",
    capabilities: ["Store development and management", "Theme customization and custom sections", "Product-page and conversion review", "Shopify technical SEO", "Storefront speed and usability optimization"],
    scopeNote: "The selected store, theme, integrations and requested work determine project scope.",
  },
  {
    id: "ebay",
    label: "02 / EBAY PRACTICE",
    title: "Research, listings and seller operations.",
    introduction: "Marketplace capabilities support seller research, listing quality and day-to-day e-commerce workflows.",
    capabilities: ["Product and competitor research", "eBay listing SEO and item information", "Premium HTML listing descriptions", "Listing, inventory and order workflows", "Seller performance context and policy-aware operations"],
    scopeNote: "These describe areas of capability; service availability and authorized task boundaries are confirmed for each inquiry.",
  },
];

export const skillsPageCategories: readonly {
  id: SkillCategory;
  label: string;
  description: string;
}[] = [
  {
    id: "ecommerce",
    label: "E-commerce Platforms",
    description:
      "Shopify store and theme knowledge alongside eBay marketplace and seller workflows.",
  },
  {
    id: "frontend",
    label: "Storefront Technology",
    description:
      "Shopify storefront interfaces, theme implementation and e-commerce technologies.",
  },
  {
    id: "animation",
    label: "Motion & Interaction",
    description:
      "Purposeful animation, scroll-driven experiences and interactive interfaces.",
  },
  {
    id: "tools",
    label: "Development & Design Tools",
    description:
      "Design workflows, styling systems and maintainable development practices.",
  },
];

export const skillsApplications = [
  {
    id: "shopify",
    number: "01",
    title: "Shopify Store Development",
    description:
      "Create tailored storefront experiences with configurable sections, responsive layouts and maintainable theme components.",
    technologies: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "CSS",
    ],
    href: "/services/shopify",
    linkLabel: "Explore Shopify services",
  },
  {
    id: "ebay",
    number: "02",
    title: "eBay Marketplace Operations",
    description:
      "Support agreed eBay listing and seller workflows, with service availability and scope confirmed for each engagement.",
    technologies: [
      "eBay Seller Hub",
      "Listing details",
      "Seller workflows",
    ],
    href: "/services/ebay",
    linkLabel: "Explore eBay services",
  },
  {
    id: "motion",
    number: "03",
    title: "Shopify Store Experience Optimization",
    description:
      "Review Shopify storefront usability, responsive presentation and interaction patterns within an agreed scope.",
    technologies: [
      "GSAP",
      "JavaScript",
      "CSS",
      "Figma",
    ],
    href: "/work",
    linkLabel: "Explore portfolio projects",
  },
] as const;
