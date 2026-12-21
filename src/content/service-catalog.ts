import type {
  ServiceCatalogEntry,
  ServiceCategoryDefinition,
  ServiceCategoryId,
  ServiceMetadata,
  ServicePublicationState,
  ServiceSlug,
} from "@/types/service-catalog";

export const serviceCategories = {
  shopify: {
    id: "shopify",
    label: "Shopify Services",
    shortLabel: "Shopify",
    description:
      "Shopify storefront and theme services shaped around your products, customer journey and agreed store requirements.",
    landingPath: "/services/shopify",
    portfolioCategory: "shopify",
    contactPath: "/contact?mode=brief&category=shopify",
    searchTerms: [
      "Shopify services",
      "Shopify store redesign",
      "Shopify theme development",
      "Shopify storefront optimization",
    ],
    landing: {
      eyebrow: "SHOPIFY STOREFRONT & THEME WORK",
      title: "A Shopify store",
      accent: "built around your business.",
      introduction:
        "Shopify storefront services for merchants who want clearer product journeys, a considered theme and responsive store experiences. Work is scoped around your existing store or launch requirements.",
      audience:
        "For businesses planning or improving a Shopify storefront, from a focused theme update to a broader store refresh.",
      focusIntro:
        "Current Shopify services and their deliverables are drawn from the published catalog. Each project confirms scope, platform constraints and review points before implementation.",
      focusPoints: [
        "Theme and storefront implementation",
        "Product and collection presentation",
        "Responsive usability and experience",
      ],
      benefits: [
        {
          title: "A clearer store experience",
          description:
            "Organize storefront content and navigation around the products and shopping tasks agreed for the project.",
        },
        {
          title: "Work shaped to your theme",
          description:
            "Review the current Shopify theme and requirements before deciding what can be changed safely.",
        },
        {
          title: "Defined deliverables",
          description:
            "Confirm the templates, sections, review steps and handoff before work begins.",
        },
      ],
      process: [
        { title: "Store context", description: "Review the current store, products, theme and project goals." },
        { title: "Scope and direction", description: "Agree the page areas, theme work, deliverables and review points." },
        { title: "Theme implementation", description: "Complete the approved storefront changes within the agreed access and platform limits." },
        { title: "Review and handoff", description: "Review the work against the agreed scope and prepare the relevant handoff notes." },
      ],
      visualLabel: "SHOPIFY STOREFRONT STUDY",
      visualNote: "Illustrative concept visual; replace or confirm image rights before production.",
    },
    faqs: [
      {
        question: "What is included in a Shopify project?",
        answer:
          "Scope depends on the selected service. Store structure, theme requirements, content, integrations and deliverables are reviewed before a project quote is prepared.",
      },
      {
        question: "Can you guarantee higher sales or a specific store speed score?",
        answer:
          "No. Sales and performance measurements depend on the store, content, devices, network and third-party services. Work is scoped around agreed improvements without guaranteed outcomes.",
      },
    ],
  },
  ebay: {
    id: "ebay",
    label: "eBay Services",
    shortLabel: "eBay",
    description:
      "Scope-led eBay marketplace support. Discuss seller priorities and confirm a suitable, policy-conscious task scope before work begins.",
    landingPath: "/services/ebay",
    portfolioCategory: "ebay",
    contactPath: "/contact?mode=brief&category=ebay",
    searchTerms: [
      "eBay marketplace support",
      "eBay seller workflow support",
      "eBay marketplace services",
    ],
    landing: {
      eyebrow: "EBAY MARKETPLACE SUPPORT",
      title: "Support for your",
      accent: "eBay business.",
      introduction:
        "A starting point for discussing the operational needs of your eBay business. Share your priorities and account context so the requested work, access boundaries and current marketplace requirements can be reviewed together.",
      audience:
        "For eBay sellers looking to discuss marketplace operations and define a specific project scope.",
      focusIntro:
        "Every eBay engagement is discussed individually. Availability and fit are confirmed before tasks are agreed, using seller-authorized access and policy-conscious workflows.",
      focusPoints: [
        "Understand the seller's priorities",
        "Agree authorized task boundaries",
        "Review work against the agreed scope",
      ],
      benefits: [
        {
          title: "A clear starting point",
          description:
            "Describe the marketplace context and priorities before agreeing what work, if any, is suitable.",
        },
        {
          title: "Defined access boundaries",
          description:
            "Confirm seller authorization, responsibilities and limitations as part of project scoping.",
        },
        {
          title: "Realistic expectations",
          description:
            "Discuss tasks and review points without promising sales, search placement or account decisions.",
        },
      ],
      process: [
        { title: "Marketplace context", description: "Discuss the seller's goals, account context and requested work." },
        { title: "Fit and scope", description: "Confirm availability, authorized access, task boundaries and deliverables." },
        { title: "Agreed work", description: "Carry out only the tasks accepted into the written project scope." },
        { title: "Review and next steps", description: "Review completed in-scope work and discuss any separately agreed follow-up." },
      ],
      visualLabel: "SELLER WORKFLOW",
      visualNote: "Illustrative workflow, not a live eBay Seller Hub interface.",
    },
    faqs: [
      {
        question: "Can eBay listing optimization guarantee search placement or sales?",
        answer:
          "No. Listing visibility and sales depend on buyer demand, item data, competition, account status and marketplace systems. No placement or sales outcome is guaranteed.",
      },
      {
        question: "Can you guarantee account reinstatement or defect removal?",
        answer:
          "No. Any proposed seller support would focus on reviewing available information and policy-aligned next steps. eBay makes account and policy decisions.",
      },
    ],
  },
} as const satisfies Record<ServiceCategoryId, ServiceCategoryDefinition>;

type ServiceDefinition = {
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
  publicationState: ServicePublicationState;
  searchTerms: readonly string[];
  searchQuestions: readonly string[];
  image?: {
    src: string;
    alt: string;
  };
  icon?: ServiceCatalogEntry["icon"];
};

const definitions = [
  {
    slug: "shopify-store-development",
    categoryId: "shopify",
    category: "Store Development",
    title: "Shopify Store Development",
    shortTitle: "Store Development",
    description:
      "Proposed Shopify store development covering storefront structure, theme setup and agreed store requirements.",
    audience: "Businesses planning a new Shopify storefront.",
    requirement: "I am planning a Shopify store.",
    deliverables: ["Store structure", "Theme setup", "Responsive storefront"],
    benefits: ["A storefront planned around agreed products and content."],
    technologies: ["Shopify", "Liquid"],
    publicationState: "owner-review",
    searchTerms: ["Shopify store development", "Shopify store setup"],
    searchQuestions: ["What is included in Shopify store development?"],
    icon: "store",
  },
  {
    slug: "shopify-store-redesign",
    categoryId: "shopify",
    category: "Store Redesign",
    title: "Shopify Store Redesign",
    shortTitle: "Store Redesign",
    description:
      "Refresh an existing Shopify store with a modern visual direction, clearer navigation and a consistent shopping experience across devices.",
    audience: "Shopify store owners reviewing an existing storefront.",
    requirement: "My existing Shopify store needs a redesign.",
    deliverables: ["Storefront layout redesign", "Responsive product and collection layouts", "Navigation and interface improvements", "Brand-aligned styling"],
    benefits: ["A clearer storefront structure and more consistent responsive presentation."],
    technologies: ["Shopify", "Liquid", "CSS", "Figma"],
    publicationState: "published",
    searchTerms: ["Shopify store redesign", "Shopify website redesign"],
    searchQuestions: ["What is included in a Shopify store redesign?", "Can an existing Shopify store be redesigned?"],
    image: { src: "/images/services-page/redesign.jpg", alt: "Illustrative e-commerce storefront concept" },
    icon: "store",
  },
  {
    slug: "custom-shopify-theme-development",
    categoryId: "shopify",
    category: "Theme Development",
    title: "Custom Shopify Theme Development",
    shortTitle: "Custom Shopify Themes",
    description:
      "Develop Shopify theme components and storefront functionality around agreed brand, product presentation and business requirements.",
    audience: "Shopify businesses requiring custom sections, templates or theme functionality.",
    requirement: "I need custom Shopify sections or theme features.",
    deliverables: ["Custom Shopify sections", "Liquid templates", "Configurable theme settings", "Responsive components"],
    benefits: ["Theme components shaped around agreed storefront needs."],
    technologies: ["Shopify", "Liquid", "JavaScript", "CSS"],
    publicationState: "published",
    searchTerms: ["custom Shopify theme development", "Shopify theme customization", "custom Shopify sections"],
    searchQuestions: ["Can an existing Shopify theme be customized?", "Can custom Shopify sections be developed?"],
    image: { src: "/images/services-page/theme.jpg", alt: "Illustrative theme development workspace" },
    icon: "code",
  },
  {
    slug: "shopify-product-page-optimization",
    categoryId: "shopify",
    category: "Product Page Optimization",
    title: "Shopify Product Page Optimization",
    shortTitle: "Product Pages",
    description:
      "Proposed review and refinement of Shopify product page structure, information hierarchy and responsive product presentation.",
    audience: "Shopify merchants reviewing product page usability.",
    requirement: "I want to review my Shopify product pages.",
    deliverables: ["Product page review", "Content hierarchy recommendations", "Agreed interface refinements"],
    benefits: ["Product information organized around the agreed customer journey."],
    technologies: ["Shopify", "Liquid", "CSS"],
    publicationState: "owner-review",
    searchTerms: ["Shopify product page optimization", "Shopify product page design"],
    searchQuestions: ["How can a Shopify product page be improved?"],
    icon: "responsive",
  },
  {
    slug: "shopify-speed-optimization",
    categoryId: "shopify",
    category: "Store Performance",
    title: "Shopify Speed Optimization",
    shortTitle: "Store Speed",
    description:
      "Proposed technical review of Shopify storefront loading behavior, assets and theme code, followed by scoped improvements where practical.",
    audience: "Shopify merchants investigating storefront loading issues.",
    requirement: "I want to review my Shopify store's performance.",
    deliverables: ["Performance review", "Prioritized findings", "Agreed theme or asset improvements"],
    benefits: ["A documented set of practical performance actions without a promised score."],
    technologies: ["Shopify", "Liquid", "Lighthouse"],
    publicationState: "owner-review",
    searchTerms: ["Shopify speed optimization", "Shopify theme performance"],
    searchQuestions: ["Can Shopify store loading performance be improved?"],
    icon: "performance",
  },
  {
    slug: "shopify-conversion-optimization",
    categoryId: "shopify",
    category: "Store Experience Optimization",
    title: "Shopify Conversion Optimization",
    shortTitle: "Store Experience",
    description:
      "Proposed usability-led review of Shopify storefront journeys and interface friction, with changes scoped to available evidence and requirements.",
    audience: "Shopify merchants reviewing storefront usability and customer journeys.",
    requirement: "I want to review my Shopify shopping experience.",
    deliverables: ["Journey review", "Interface observations", "Prioritized agreed improvements"],
    benefits: ["A structured way to identify and discuss potential user experience improvements."],
    technologies: ["Shopify", "UI/UX", "Analytics where available"],
    publicationState: "owner-review",
    searchTerms: ["Shopify conversion optimization", "Shopify store UX"],
    searchQuestions: ["What can a Shopify store usability review cover?"],
    icon: "responsive",
  },
  {
    slug: "shopify-store-management",
    categoryId: "shopify",
    category: "Store Management",
    title: "Shopify Store Management",
    shortTitle: "Store Management",
    description:
      "Proposed ongoing Shopify storefront support with responsibilities, access and service boundaries agreed before work begins.",
    audience: "Shopify merchants seeking defined ongoing storefront support.",
    requirement: "I am considering ongoing Shopify support.",
    deliverables: ["Agreed support scope", "Defined task process", "Documented access boundaries"],
    benefits: ["A clear agreement about support responsibilities and communication."],
    technologies: ["Shopify"],
    publicationState: "owner-review",
    searchTerms: ["Shopify store management", "Shopify ongoing support"],
    searchQuestions: ["What can Shopify store support include?"],
    icon: "store",
  },
  {
    slug: "ebay-account-management",
    categoryId: "ebay",
    category: "Account Management",
    title: "eBay Account Management",
    shortTitle: "Account Management",
    description:
      "Proposed operational support for agreed eBay seller account tasks; excludes guarantees about account status or marketplace decisions.",
    audience: "eBay sellers seeking help with defined account operations.",
    requirement: "I want to discuss eBay account operations.",
    deliverables: ["Agreed task scope", "Operational review", "Documented next steps"],
    benefits: ["A clearly scoped approach to routine marketplace operations."],
    technologies: ["eBay Seller Hub"],
    publicationState: "owner-review",
    searchTerms: ["eBay account management", "eBay seller support"],
    searchQuestions: ["What can eBay account management support cover?"],
    icon: "store",
  },
  {
    slug: "ebay-store-optimization",
    categoryId: "ebay",
    category: "Store Optimization",
    title: "eBay Store Optimization",
    shortTitle: "Store Optimization",
    description:
      "Proposed review of eBay store organization and buyer-facing presentation within available seller tools and policies.",
    audience: "eBay sellers reviewing store organization and presentation.",
    requirement: "I want to review my eBay store setup.",
    deliverables: ["Store review", "Organization recommendations", "Agreed presentation updates"],
    benefits: ["A more organized store experience based on the agreed scope."],
    technologies: ["eBay Seller Hub"],
    publicationState: "owner-review",
    searchTerms: ["eBay store optimization", "eBay store setup"],
    searchQuestions: ["How can an eBay store be organized?"],
    icon: "store",
  },
  {
    slug: "ebay-product-research",
    categoryId: "ebay",
    category: "Product Research",
    title: "eBay Product Research",
    shortTitle: "Product Research",
    description:
      "Proposed research support using available marketplace information to help evaluate product and listing decisions; no sales outcome is promised.",
    audience: "eBay sellers evaluating product opportunities.",
    requirement: "I want to discuss product research for eBay.",
    deliverables: ["Agreed research questions", "Available market observations", "Scope-limited findings"],
    benefits: ["A documented input for seller decision-making, not a sales prediction."],
    technologies: ["eBay Seller Hub", "Available marketplace research tools"],
    publicationState: "owner-review",
    searchTerms: ["eBay product research", "eBay product opportunity research"],
    searchQuestions: ["What can eBay product research help evaluate?"],
    icon: "responsive",
  },
  {
    slug: "ebay-competitor-research",
    categoryId: "ebay",
    category: "Competitor Research",
    title: "eBay Competitor Research",
    shortTitle: "Competitor Research",
    description:
      "Proposed comparison of publicly visible competing listings and store presentation, within eBay policies and available information.",
    audience: "eBay sellers comparing visible marketplace listings.",
    requirement: "I want to compare relevant eBay listings.",
    deliverables: ["Agreed comparison scope", "Public listing observations", "Organized findings"],
    benefits: ["A clearer view of selected visible listing differences."],
    technologies: ["eBay marketplace search"],
    publicationState: "owner-review",
    searchTerms: ["eBay competitor research", "eBay listing competitor analysis"],
    searchQuestions: ["What can be compared in eBay competitor research?"],
    icon: "responsive",
  },
  {
    slug: "ebay-seo-listing-optimization",
    categoryId: "ebay",
    category: "Listing Optimization",
    title: "eBay SEO Listing Optimization",
    shortTitle: "Listing Optimization",
    description:
      "Proposed listing improvements informed by relevant titles, item specifics, product identifiers and accurate item information. No ranking is guaranteed.",
    audience: "eBay sellers improving listing completeness and relevance.",
    requirement: "I want to review eBay listing quality.",
    deliverables: ["Listing review", "Title and item-specific recommendations", "Agreed listing edits"],
    benefits: ["Listings can provide clearer, more complete item information to buyers."],
    technologies: ["eBay Seller Hub", "Item specifics"],
    publicationState: "owner-review",
    searchTerms: ["eBay listing optimization", "eBay listing SEO", "eBay item specifics"],
    searchQuestions: ["How can eBay listing details be improved?"],
    icon: "performance",
  },
  {
    slug: "ebay-html-listing-descriptions",
    categoryId: "ebay",
    category: "Listing Presentation",
    title: "Premium eBay HTML Listing Descriptions",
    shortTitle: "HTML Listing Descriptions",
    description:
      "Proposed responsive listing description layouts using supported markup and accurate seller-provided product information.",
    audience: "eBay sellers seeking a clearer listing description layout.",
    requirement: "I want a designed eBay listing description.",
    deliverables: ["Description structure", "Responsive layout", "Seller-approved item copy"],
    benefits: ["Product information presented in a consistent, readable format."],
    technologies: ["HTML", "CSS", "eBay listing requirements"],
    publicationState: "owner-review",
    searchTerms: ["eBay HTML listing description", "eBay listing template design"],
    searchQuestions: ["Can an eBay listing description be formatted with HTML?"],
    icon: "code",
  },
  {
    slug: "ebay-listing-management",
    categoryId: "ebay",
    category: "Listing Management",
    title: "eBay Listing Management",
    shortTitle: "Listing Management",
    description:
      "Proposed listing workflow support covering agreed listing updates and routine catalog maintenance.",
    audience: "eBay sellers managing an established listing catalog.",
    requirement: "I need help maintaining eBay listings.",
    deliverables: ["Agreed listing tasks", "Listing updates", "Change records as scoped"],
    benefits: ["A repeatable process for agreed listing maintenance."],
    technologies: ["eBay Seller Hub"],
    publicationState: "owner-review",
    searchTerms: ["eBay listing management", "eBay listing updates"],
    searchQuestions: ["What can eBay listing management include?"],
    icon: "store",
  },
  {
    slug: "ebay-inventory-management",
    categoryId: "ebay",
    category: "Inventory Management",
    title: "eBay Inventory Management",
    shortTitle: "Inventory Management",
    description:
      "Proposed support organizing agreed inventory updates and listing quantities using seller-authorized tools and workflows.",
    audience: "eBay sellers reviewing inventory and listing processes.",
    requirement: "I want to discuss eBay inventory workflows.",
    deliverables: ["Workflow review", "Agreed inventory tasks", "Documented update process"],
    benefits: ["A clearer process for managing agreed inventory changes."],
    technologies: ["eBay Seller Hub"],
    publicationState: "owner-review",
    searchTerms: ["eBay inventory management", "eBay inventory workflow"],
    searchQuestions: ["How can eBay inventory updates be organized?"],
    icon: "store",
  },
  {
    slug: "ebay-promoted-listings-management",
    categoryId: "ebay",
    category: "Promoted Listings",
    title: "eBay Promoted Listings Management",
    shortTitle: "Promoted Listings",
    description:
      "Proposed campaign setup and review for eBay Promoted Listings, subject to eligibility, seller approval and current marketplace rules.",
    audience: "Eligible eBay sellers considering promoted listing campaigns.",
    requirement: "I want to discuss eBay promoted listing campaigns.",
    deliverables: ["Campaign scope review", "Seller-approved setup", "Available campaign monitoring"],
    benefits: ["A documented approach to campaign settings without promising results."],
    technologies: ["eBay Seller Hub"],
    publicationState: "owner-review",
    searchTerms: ["eBay Promoted Listings management", "eBay promoted listings campaign"],
    searchQuestions: ["What should be reviewed before starting Promoted Listings?"],
    icon: "performance",
  },
  {
    slug: "ebay-order-management",
    categoryId: "ebay",
    category: "Order Management",
    title: "eBay Order Management",
    shortTitle: "Order Management",
    description:
      "Proposed assistance with agreed order administration tasks using seller-authorized workflows and accurate fulfillment information.",
    audience: "eBay sellers reviewing order handling workflows.",
    requirement: "I want to discuss eBay order workflows.",
    deliverables: ["Workflow review", "Agreed administrative tasks", "Escalation boundaries"],
    benefits: ["A clearly defined process for the order tasks in scope."],
    technologies: ["eBay Seller Hub"],
    publicationState: "owner-review",
    searchTerms: ["eBay order management", "eBay order processing support"],
    searchQuestions: ["What eBay order tasks can be scoped for support?"],
    icon: "store",
  },
  {
    slug: "ebay-seller-performance-support",
    categoryId: "ebay",
    category: "Seller Performance Support",
    title: "eBay Seller Performance Support",
    shortTitle: "Seller Performance",
    description:
      "Proposed review of available seller performance information and policy-aligned improvement steps. Reinstatement and defect removal are not guaranteed.",
    audience: "eBay sellers seeking to understand available performance information.",
    requirement: "I want to review eBay seller performance information.",
    deliverables: ["Available information review", "Policy-aligned observations", "Practical next-step discussion"],
    benefits: ["A structured review without promising an account or policy outcome."],
    technologies: ["eBay Seller Hub", "eBay policies"],
    publicationState: "owner-review",
    searchTerms: ["eBay seller performance support", "eBay seller standards review"],
    searchQuestions: ["Can anyone guarantee eBay account reinstatement?"],
    icon: "responsive",
  },
  {
    slug: "ebay-dropshipping-consulting",
    categoryId: "ebay",
    category: "Dropshipping Consulting",
    title: "eBay Dropshipping Consulting",
    shortTitle: "Dropshipping Consulting",
    description:
      "Proposed consultation on eBay dropshipping workflows, focused on reviewing current marketplace policies and seller responsibilities.",
    audience: "Sellers evaluating an eBay dropshipping workflow.",
    requirement: "I want to discuss an eBay dropshipping model.",
    deliverables: ["Workflow discussion", "Current policy review pointers", "Risk and responsibility questions"],
    benefits: ["A policy-conscious discussion; no account or sales outcome is promised."],
    technologies: ["eBay policies", "Seller workflow tools"],
    publicationState: "owner-review",
    searchTerms: ["eBay dropshipping consulting", "eBay dropshipping policy"],
    searchQuestions: ["What eBay policies should a dropshipping workflow consider?"],
    icon: "responsive",
  },
  {
    slug: "custom-responsive-websites",
    categoryId: "shopify",
    category: "Shopify Responsive Storefronts",
    title: "Responsive Shopify Storefront Development",
    shortTitle: "Responsive Storefronts",
    description:
      "Develop responsive Shopify storefront layouts using theme components and an implementation scope agreed for the store.",
    audience: "Shopify merchants planning storefront layouts across screen sizes.",
    requirement: "I need responsive Shopify storefront development.",
    deliverables: ["Responsive Shopify storefront layouts", "Theme component implementation", "Accessible storefront interactions"],
    benefits: ["A Shopify storefront suited to the agreed content and functional scope."],
    technologies: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    publicationState: "published",
    searchTerms: ["responsive Shopify storefront", "Shopify mobile storefront design"],
    searchQuestions: ["How can a Shopify storefront support mobile shoppers?", "Can Shopify theme layouts adapt across screen sizes?"],
    image: { src: "/images/services-page/web-development.jpg", alt: "Illustrative responsive Shopify storefront concept" },
    icon: "responsive",
  },
  {
    slug: "speed-ui-ux-optimization",
    categoryId: "shopify",
    category: "Shopify Store Performance and UX",
    title: "Shopify Speed & UI/UX Optimization",
    shortTitle: "Store Speed & UX",
    description:
      "Review Shopify storefront loading behavior, responsive layouts and usability, then scope practical theme and asset improvements.",
    audience: "Shopify merchants reviewing storefront performance or usability.",
    requirement: "My Shopify store feels slow or difficult to use.",
    deliverables: ["Shopify storefront performance review", "Theme and asset recommendations", "Responsive UI/UX improvements"],
    benefits: ["Practical improvements scoped to the existing Shopify storefront and available evidence."],
    technologies: ["Lighthouse", "CSS", "JavaScript", "Figma"],
    publicationState: "published",
    searchTerms: ["Shopify speed optimization", "Shopify store UX optimization"],
    searchQuestions: ["How can Shopify storefront performance and usability be reviewed?"],
    image: { src: "/images/services-page/optimization.jpg", alt: "Illustrative website optimization workspace" },
    icon: "performance",
  },
  {
    slug: "technical-seo",
    categoryId: "shopify",
    category: "Shopify Technical SEO",
    title: "Shopify Technical SEO",
    shortTitle: "Technical SEO",
    description:
      "Proposed technical SEO review for Shopify storefronts, covering crawlable structure, metadata, canonical signals and structured data where appropriate.",
    audience: "Shopify merchants reviewing technical storefront foundations.",
    requirement: "I want to review Shopify technical SEO foundations.",
    deliverables: ["Technical review", "Prioritized implementation notes", "Agreed technical changes"],
    benefits: ["Clearer technical foundations; no ranking outcome is guaranteed."],
    technologies: ["Search Console where authorized", "Metadata", "Structured data"],
    publicationState: "owner-review",
    searchTerms: ["Shopify technical SEO", "Shopify technical SEO review"],
    searchQuestions: ["What can a Shopify technical SEO review address?"],
    icon: "performance",
  },
] as const satisfies readonly ServiceDefinition[];

const categoryOrder: Record<ServiceCategoryId, number> = {
  shopify: 0,
  ebay: 1,
};

export const serviceCatalog: readonly ServiceCatalogEntry[] =
  (definitions as readonly ServiceDefinition[]).map((item, index) => ({
    ...item,
    id: `service-${String(index + 1).padStart(2, "0")}`,
    number: String(index + 1).padStart(2, "0"),
    image: {
      src: item.image?.src ?? null,
      alt: item.image?.alt ?? `${item.title} illustrative reference`,
      width: 1400,
      height: 900,
      illustrative: true,
      temporary: true,
    },
    pricing: {
      mode: "quote",
      amount: null,
      currency: null,
    },
    icon: item.icon ?? "store",
    enabled: item.publicationState === "published",
    order: categoryOrder[item.categoryId] * 100 + index + 1,
    href: `/services/${item.slug}`,
    contactPath: `/contact?mode=brief&service=${item.slug}`,
  }));

export const publishedServices = serviceCatalog.filter(
  service => service.enabled && service.publicationState === "published"
);

export const ownerReviewServices = serviceCatalog.filter(
  service => service.publicationState === "owner-review"
);

export function getServiceBySlug(slug: string): ServiceCatalogEntry | undefined {
  return serviceCatalog.find(service => service.slug === slug);
}

export function getPublishedServiceBySlug(
  slug: string
): ServiceCatalogEntry | undefined {
  return publishedServices.find(service => service.slug === slug);
}

export function getServicesByCategory(
  categoryId: ServiceCategoryId,
  includeOwnerReview = false
): readonly ServiceCatalogEntry[] {
  return serviceCatalog.filter(service =>
    service.categoryId === categoryId &&
    (includeOwnerReview || service.publicationState === "published")
  );
}

export function getServiceMetadata(
  service: ServiceCatalogEntry
): ServiceMetadata {
  return {
    title: service.title,
    description: service.description,
    path: service.href,
    primaryKeyword: service.title,
    relatedKeywords: [...service.searchTerms],
    searchQuestions: [...service.searchQuestions],
  };
}

export function getCategoryMetadata(
  categoryId: ServiceCategoryId
): ServiceMetadata {
  const category = serviceCategories[categoryId];
  const activeItems = getServicesByCategory(categoryId);

  return {
    title: category.label,
    description: category.description,
    path: category.landingPath,
    primaryKeyword: category.label,
    relatedKeywords: [
      ...category.searchTerms,
      ...activeItems.map(service => service.title),
    ],
    searchQuestions: category.faqs.map(item => item.question),
  };
}

export function getServiceCategory(
  categoryId: ServiceCategoryId
): ServiceCategoryDefinition {
  return serviceCategories[categoryId];
}
