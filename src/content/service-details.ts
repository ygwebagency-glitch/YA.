import type { ServiceSlug } from "@/types/service-catalog";

import type {
  ServiceDetailContent,
} from "@/types/service-detail";

export const serviceDetails: Partial<
  Record<ServiceSlug, ServiceDetailContent>
> = {
  "shopify-store-redesign": {
    headline: "Transform your storefront.",

    introduction:
      "Refresh your existing Shopify store with a cohesive visual identity, responsive layouts and clearer shopping journeys.",

    challenges: [
      {
        problem: "Outdated storefront design",
        solution: "Modern visual identity",
        description:
          "Align the storefront layout, typography and visual presentation with your current brand.",
      },
      {
        problem: "Confusing product navigation",
        solution: "Clear shopping journeys",
        description:
          "Review navigation, collections and product discovery to make browsing more intuitive.",
      },
      {
        problem: "Inconsistent mobile experience",
        solution: "Responsive storefront layouts",
        description:
          "Adapt key storefront sections to support different screen sizes.",
      },
    ],

    process: [
      {
        title: "Store Review",
        description:
          "Review your current storefront, brand requirements and existing theme.",
      },
      {
        title: "Design Direction",
        description:
          "Define the visual approach, page hierarchy and interface improvements.",
      },
      {
        title: "Theme Implementation",
        description:
          "Implement the agreed redesign using suitable Shopify theme components.",
      },
      {
        title: "Review & Delivery",
        description:
          "Review the agreed layouts and prepare the updated storefront for approval.",
      },
    ],

    faq: [
      {
        question:
          "Can you redesign my existing Shopify store?",
        answer:
          "Yes. The project begins with a review of your existing theme, content and requirements. The agreed redesign can then be implemented using suitable theme components.",
      },
      {
        question:
          "How much does a Shopify store redesign cost?",
        answer:
          "Pricing depends on the number of pages, theme requirements, custom functionality and the scope of the redesign. A project-specific quotation is prepared after discussing these requirements.",
      },
      {
        question:
          "Will my products and existing content be preserved?",
        answer:
          "Existing content and product data are reviewed before development. Any required changes, migration or restructuring are agreed as part of the project scope.",
      },
      {
        question:
          "How long does a store redesign take?",
        answer:
          "The timeline depends on the complexity of the store, required changes and availability of content. An estimated schedule is agreed before development.",
      },
    ],

    packages: [],

  },

  "custom-shopify-theme-development": {
    headline: "Build beyond the template.",

    introduction:
      "Develop tailored Shopify sections, templates and theme functionality around your brand and storefront requirements.",

    challenges: [
      {
        problem: "Limited theme flexibility",
        solution: "Custom theme components",
        description:
          "Create reusable sections that support the agreed content and layout requirements.",
      },
      {
        problem: "Difficult content updates",
        solution: "Configurable theme settings",
        description:
          "Provide suitable theme editor settings for supported content and presentation options.",
      },
      {
        problem: "Generic storefront layouts",
        solution: "Brand-specific templates",
        description:
          "Develop tailored storefront templates that reflect the agreed visual direction.",
      },
    ],

    process: [
      {
        title: "Requirements",
        description:
          "Identify required theme features, templates and content settings.",
      },
      {
        title: "Component Planning",
        description:
          "Plan the structure of reusable sections and theme configuration.",
      },
      {
        title: "Liquid Development",
        description:
          "Implement the agreed Liquid templates, styles and interactions.",
      },
      {
        title: "Testing & Handoff",
        description:
          "Review supported functionality and explain relevant theme settings.",
      },
    ],

    faq: [
      {
        question:
          "Can you customize my existing Shopify theme?",
        answer:
          "Yes, subject to the theme structure and licensing requirements. The existing theme is reviewed before the customization scope is agreed.",
      },
      {
        question:
          "Can you develop custom Shopify sections?",
        answer:
          "Custom sections can be developed using Liquid, CSS, JavaScript and supported Shopify theme settings.",
      },
      {
        question:
          "Can I edit the new sections myself?",
        answer:
          "Supported content and layout settings can be exposed through the Shopify theme editor according to the agreed requirements.",
      },
      {
        question:
          "How is custom theme development priced?",
        answer:
          "The quotation depends on the number of components, complexity of functionality and required theme integrations.",
      },
    ],

    packages: [],

  },

  "custom-responsive-websites": {
    headline: "A storefront built around your store.",

    introduction:
      "Build responsive Shopify storefront layouts with reusable theme components suited to the agreed store requirements.",

    challenges: [
      {
        problem: "Theme layout limitations",
        solution: "Tailored storefront layouts",
        description:
          "Plan Shopify page structures around the store identity and product content.",
      },
      {
        problem: "Inconsistent mobile storefront",
        solution: "Responsive Shopify layouts",
        description:
          "Adapt key Shopify theme sections to supported mobile, tablet and desktop screen sizes.",
      },
      {
        problem: "Difficult theme updates",
        solution: "Maintainable Shopify theme",
        description:
          "Organize theme components and settings to support future storefront updates.",
      },
    ],

    process: [
      {
        title: "Project Discovery",
        description:
          "Understand the Shopify store, products, audience and required theme functionality.",
      },
      {
        title: "Interface Planning",
        description:
          "Define storefront layouts, navigation and the visual direction.",
      },
      {
        title: "Development",
        description:
          "Build responsive Shopify theme components and agreed storefront functionality.",
      },
      {
        title: "Review & Launch",
        description:
          "Review the agreed Shopify changes and prepare the theme for merchant approval.",
      },
    ],

    faq: [
      {
        question:
          "Which Shopify store features can be customized?",
        answer:
          "This service focuses on responsive Shopify storefront themes and interfaces. The store, theme and specific requirements are reviewed before scope is agreed.",
      },
      {
        question:
          "Can Shopify storefront layouts support mobile screens?",
        answer:
          "Responsive Shopify layouts are included in the agreed scope. Supported devices and browser requirements are confirmed during planning.",
      },
      {
        question:
          "Is technical SEO included in Shopify storefront work?",
        answer:
          "Technical SEO foundations can include descriptive metadata, semantic page structure and crawlable navigation. Ongoing SEO campaigns are a separate scope.",
      },
      {
        question:
          "How is Shopify storefront work priced?",
        answer:
          "Pricing depends on theme requirements, page templates, integrations and functionality. A quotation follows a review of the Shopify store.",
      },
    ],

    packages: [],

  },

  "speed-ui-ux-optimization": {
    headline: "Make every interaction count.",

    introduction:
      "Identify practical opportunities to improve loading behavior, interface consistency and usability across your existing Shopify storefront.",

    challenges: [
      {
        problem: "Heavy storefront assets",
        solution: "Asset optimization",
        description:
          "Review image sizes, loading strategies and Shopify theme resources.",
      },
      {
        problem: "Inconsistent storefront layouts",
        solution: "Responsive UI improvements",
        description:
          "Identify layout problems and implement agreed interface corrections.",
      },
      {
        problem: "Unclear shopping journeys",
        solution: "Usability-focused refinements",
        description:
          "Review storefront navigation, product information hierarchy and shopping interactions.",
      },
    ],

    process: [
      {
        title: "Website Audit",
        description:
          "Review available performance measurements and interface behavior.",
      },
      {
        title: "Prioritization",
        description:
          "Identify actionable improvements based on the website and project scope.",
      },
      {
        title: "Optimization",
        description:
          "Implement agreed asset, layout and interaction improvements.",
      },
      {
        title: "Reassessment",
        description:
          "Review the updated website under documented testing conditions.",
      },
    ],

    faq: [
      {
        question:
          "Can you improve Shopify store loading performance?",
        answer:
          "Potential Shopify performance improvements are identified through a review. Results depend on the theme, apps, store content and implementation constraints; no score is guaranteed.",
      },
      {
        question:
          "Do you guarantee a specific Lighthouse score?",
        answer:
          "No fixed score is guaranteed. Performance measurements vary by device, network conditions, website content and third-party services.",
      },
      {
        question:
          "Can you improve Shopify mobile usability?",
        answer:
          "Responsive layout and usability issues can be reviewed and corrected within the agreed project scope.",
      },
      {
        question:
          "Is a complete redesign required?",
        answer:
          "Not always. Some websites benefit from targeted improvements, while others require more extensive changes. The initial review helps determine the appropriate approach.",
      },
    ],

    packages: [],

  },
};

export function getServiceDetail(
  slug: ServiceSlug
): ServiceDetailContent | undefined {
  return serviceDetails[slug];
}
