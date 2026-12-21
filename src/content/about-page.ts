import type {
  AboutPageContent,
} from "@/types/about-page";

export const aboutPageContent = {
  hero: {
    eyebrow: "01 / YOUSAF ABBAS",

    title: "Shopify & eBay.",
    accent: "E-commerce,\nwith intent.",

    description:
      "I'm Yousaf Abbas — Shopify & eBay E-commerce Specialist. I work across Shopify storefront experiences and eBay marketplace operations, with each engagement shaped around clear business requirements.",

    actions: [
      {
        label: "Explore My Work",
        href: "/work",
        variant: "primary",
      },
      {
        label: "Let's Connect",
        href: "/contact?mode=brief",
        variant: "secondary",
      },
    ],
  },

  biography: {
    title: "E-commerce work with a clear purpose.",

    paragraphs: [
      "I focus on the practical details behind online commerce: how a Shopify store presents products and supports the customer journey, and how eBay listings and seller workflows are organized.",

      "Shopify projects can involve store development, theme customization, product-page improvements, performance and technical foundations. eBay requests are discussed against the seller's context, authorized access and agreed scope.",

      "I start by understanding the business requirement, existing platform setup and available materials. The work, responsibilities, deliverables and review points are made clear before implementation begins.",
    ],

    capabilities: [
      "Shopify E-commerce",
      "eBay Marketplace Services",
      "Shopify Storefront & Theme Work",
      "eBay Listing & Marketplace Operations",
    ],
  },

  values: [
    {
      id: "clean-development",
      icon: "code",
      title: "Business-led scope",
      description:
        "Begin with the store, seller workflow and business requirements that define the actual work.",
    },
    {
      id: "thoughtful-design",
      icon: "design",
      title: "Clear communication",
      description:
        "Keep deliverables, access boundaries, review points and next steps visible throughout the project.",
    },
    {
      id: "performance",
      icon: "performance",
      title: "Considered implementation",
      description:
        "Apply suitable Shopify theme, usability and performance improvements within agreed platform constraints.",
    },
    {
      id: "communication",
      icon: "communication",
      title: "Careful expectations",
      description:
        "Set realistic expectations and never promise marketplace decisions, rankings, sales or unverified outcomes.",
    },
  ],

  platformFocus: [
    {
      id: "shopify",
      label: "01 / SHOPIFY SERVICES",
      title: "Build and refine the storefront.",
      description: "Shopify work combines store requirements, product presentation and theme implementation into a considered experience for shoppers.",
      capabilities: ["Store development and redesign", "Theme customization", "Product-page and conversion review", "Technical SEO and performance work"],
      note: "Scope, access and deliverables are agreed for each store.",
    },
    {
      id: "ebay",
      label: "02 / EBAY MARKETPLACE",
      title: "Bring structure to seller workflows.",
      description: "eBay requests begin with the seller's goals and account context. Work is discussed within authorized access and current marketplace requirements.",
      capabilities: ["Product and competitor research", "Listing structure and search optimization", "Premium HTML description planning", "Store and listing operations"],
      note: "Availability and task scope are confirmed before an engagement.",
    },
  ],

  journey: [
    {
      id: "shopify",
      label: "01 / SHOPIFY STOREFRONTS",
      title: "Shopify Storefront Expertise",
      description:
        "Planning and refining Shopify storefronts around product presentation, responsive use and the merchant's agreed requirements.",

      focus: [
        "Storefront structure",
        "Responsive layouts",
        "Theme sections",
        "Accessible interactions",
      ],
    },
    {
      id: "ebay",
      label: "02 / EBAY MARKETPLACE",
      title: "eBay Seller Operations",
      description:
        "Discussing marketplace research, listing quality and seller workflows with authorized access and policy-conscious scope.",

      focus: [
        "Listing information",
        "Product and competitor research",
        "Listing SEO and HTML descriptions",
        "Seller workflows",
      ],
    },
  ],

  toolkit: [
    {
      title: "E-commerce",
      technologies: [
        "Shopify",
        "Liquid",
      ],
    },
    {
      title: "Shopify Storefront Technology",
      technologies: [
        "Shopify Liquid",
        "Shopify Theme Editor",
        "HTML",
        "CSS",
        "JavaScript",
      ],
    },
    {
      title: "Design & Motion",
      technologies: [
        "Figma",
        "GSAP",
        "Tailwind CSS",
      ],
    },
    {
      title: "eBay Marketplace",
      technologies: [
        "eBay Seller Hub",
        "Listing information",
        "Seller workflows",
      ],
    },
    {
      title: "Workflow",
      technologies: [
        "Git",
        "VS Code",
      ],
    },
  ],

  portrait: {
    src: "/images/about/portrait-real.webp",
    alt: "Portrait of Yousaf Abbas",
  },

  // Temporary illustrative image, not a personal workspace.
  workspace: {
    src: "/images/about-page/workspace.jpg",
    alt: "Illustrative modern development workspace",
  },
} as const satisfies AboutPageContent;
