import { publishedServices } from "@/content/service-catalog";
import { siteConfig } from "@/lib/seo/site.config";

export const aiDiscoveryContent = {
  identity: {
    name: siteConfig.name,
    brand: siteConfig.brand,
    role: siteConfig.role,
    summary: siteConfig.description,
    contactPath: "/contact",
    portfolioPath: "/work",
    servicesPath: "/services",
  },

  services: publishedServices.map(service => ({
    slug: service.slug,
    name: service.title,
    audience: service.audience,
    question: service.searchQuestions[0] ?? `What does ${service.title} cover?`,
    answer: service.description,
    deliverables: [...service.deliverables],
  })),

  categories: [
    {
      id: "shopify",
      name: "Shopify Services",
      path: "/services/shopify",
    },
    {
      id: "ebay",
      name: "eBay Services",
      path: "/services/ebay",
    },
  ],

  work: {
    heading: "Shopify E-commerce Portfolio",
    description:
      "Explore published Shopify portfolio concepts. eBay marketplace case studies will appear only after approved, relevant work is available.",
    evidencePolicy:
      "Concept projects and reference visuals must be clearly identified. Client results, reviews and performance metrics require verified evidence.",
  },
} as const;
