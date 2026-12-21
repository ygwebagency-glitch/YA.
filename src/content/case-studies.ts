import type {
  CaseStudyContent,
} from "@/types/case-study";

const caseStudies: Record<
  string,
  CaseStudyContent
> = {
  sadamart: {
    headline:
      "A thoughtful ecommerce experience.",

    overview:
      "SadaMart is a Shopify storefront concept exploring how product presentation, responsive layouts and a cohesive visual identity can support a clearer online shopping experience.",

    objectives: [
      {
        title: "Product discovery",
        description:
          "Explore a clear collection structure and product presentation that supports intuitive browsing.",
      },
      {
        title: "Responsive storefront",
        description:
          "Plan adaptable layouts for mobile, tablet and desktop shopping experiences.",
      },
      {
        title: "Visual consistency",
        description:
          "Establish a cohesive system of typography, spacing, colors and storefront components.",
      },
      {
        title: "Reusable sections",
        description:
          "Explore configurable Shopify theme components that support future content updates.",
      },
    ],

    approach: [
      {
        title: "Storefront planning",
        description:
          "Define the proposed storefront structure, audience requirements and content hierarchy.",
      },
      {
        title: "Interface direction",
        description:
          "Explore product cards, navigation patterns and responsive storefront layouts.",
      },
      {
        title: "Theme architecture",
        description:
          "Plan reusable Liquid sections, templates and supporting frontend components.",
      },
      {
        title: "Review strategy",
        description:
          "Define responsive, usability and performance checks for a future implementation.",
      },
    ],

    outcomes: [],

    seo: {
      title:
        "SadaMart - Shopify Store Development Concept",

      description:
        "Explore the SadaMart Shopify storefront concept, including responsive ecommerce layouts, product discovery and reusable theme development objectives.",

      primaryKeyword:
        "Shopify Store Development Case Study",

      relatedKeywords: [
        "Shopify storefront design",
        "Shopify theme development portfolio",
        "Responsive ecommerce website",
      ],

      searchQuestions: [
        "How can a Shopify storefront be structured?",
        "What is involved in Shopify theme development?",
      ],
    },
  },

  medistore: {
    headline:
      "Clarity in a digital storefront.",

    overview:
      "MediStore is a responsive web development concept exploring structured product information, accessible interface patterns and maintainable frontend architecture.",

    objectives: [
      {
        title: "Clear information hierarchy",
        description:
          "Organize product and category information into a consistent, understandable interface.",
      },
      {
        title: "Responsive navigation",
        description:
          "Explore navigation patterns suitable for different device sizes.",
      },
      {
        title: "Component consistency",
        description:
          "Define reusable interface components for product listings and supporting pages.",
      },
      {
        title: "Accessible interactions",
        description:
          "Consider readable content, keyboard navigation and clear interaction states.",
      },
    ],

    approach: [
      {
        title: "Requirements exploration",
        description:
          "Identify proposed website sections and important user journeys.",
      },
      {
        title: "Layout planning",
        description:
          "Explore responsive page structures and reusable interface patterns.",
      },
      {
        title: "Frontend architecture",
        description:
          "Plan a component-based development structure using modern web technologies.",
      },
      {
        title: "Quality review strategy",
        description:
          "Define future checks for responsiveness, accessibility and maintainability.",
      },
    ],

    outcomes: [],

    seo: {
      title:
        "MediStore - Responsive Web Development Concept",

      description:
        "Explore the MediStore responsive website concept, with structured product information, reusable frontend components and interface design objectives.",

      primaryKeyword:
        "Responsive Website Development Case Study",

      relatedKeywords: [
        "React development portfolio",
        "Responsive website design",
        "Component based web development",
      ],

      searchQuestions: [
        "How can a responsive product website be designed?",
        "What is reusable frontend architecture?",
      ],
    },
  },

  travelgo: {
    headline:
      "Designed around the journey.",

    overview:
      "TravelGo is a UI/UX design concept exploring destination discovery, readable travel information and responsive interface patterns for a travel-focused website.",

    objectives: [
      {
        title: "Destination discovery",
        description:
          "Explore a visual structure that helps visitors browse destinations and relevant information.",
      },
      {
        title: "Clear user journeys",
        description:
          "Plan understandable navigation and prominent next-step actions.",
      },
      {
        title: "Responsive design",
        description:
          "Consider how travel content can adapt across mobile and desktop interfaces.",
      },
      {
        title: "Consistent visual system",
        description:
          "Explore a cohesive combination of imagery, typography and interface components.",
      },
    ],

    approach: [
      {
        title: "Journey mapping",
        description:
          "Identify proposed visitor goals and important discovery paths.",
      },
      {
        title: "Wireframe exploration",
        description:
          "Plan page hierarchy, navigation and destination presentation.",
      },
      {
        title: "Visual design direction",
        description:
          "Explore typography, imagery and consistent interface components.",
      },
      {
        title: "Prototype review strategy",
        description:
          "Define future usability and responsive design checks.",
      },
    ],

    outcomes: [],

    seo: {
      title:
        "TravelGo - Travel Website UI/UX Design Concept",

      description:
        "Explore the TravelGo UI/UX design concept, including destination discovery, responsive layouts and travel website interface objectives.",

      primaryKeyword:
        "Travel Website UI/UX Design Case Study",

      relatedKeywords: [
        "Travel website design portfolio",
        "Responsive UI UX design",
        "Travel interface design",
      ],

      searchQuestions: [
        "How can a travel website interface be designed?",
        "What makes destination discovery intuitive?",
      ],
    },
  },
};

export function getCaseStudy(
  slug: string
): CaseStudyContent | undefined {
  return Object.prototype.hasOwnProperty.call(
    caseStudies,
    slug
  )
    ? caseStudies[slug]
    : undefined;
}