export interface PageSeo {
  title: string;
  description: string;
  path: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  searchQuestions: string[];
}

export const pageSeo = {
  home: {
    title: "Yousaf Abbas | Shopify & eBay E-commerce Specialist",
    description: "Yousaf Abbas — Shopify & eBay E-commerce Specialist focused on Shopify storefront services and eBay marketplace operations.",
    path: "/",
    primaryKeyword: "Shopify and eBay E-commerce Specialist",
    relatedKeywords: ["Shopify services", "eBay marketplace services", "eBay listing optimization"],
    searchQuestions: ["Who provides Shopify and eBay e-commerce services?", "What e-commerce services does Yousaf Abbas offer?"],
  },
  about: {
    title: "About Yousaf Abbas | Shopify & eBay E-commerce Specialist",
    description: "Meet Yousaf Abbas and learn about his Shopify e-commerce focus, eBay marketplace services and working approach.",
    path: "/about",
    primaryKeyword: "Yousaf Abbas Shopify eBay specialist",
    relatedKeywords: ["Shopify store services", "eBay marketplace management", "e-commerce UI/UX"],
    searchQuestions: ["Who is Yousaf Abbas?", "What e-commerce services does he focus on?"],
  },
  services: {
    title: "Shopify & eBay E-commerce Services",
    description: "Explore Shopify storefront services and eBay marketplace support by Yousaf Abbas. Project scope and availability are agreed before work begins.",
    path: "/services",
    primaryKeyword: "Shopify and eBay e-commerce services",
    relatedKeywords: ["Shopify theme development", "Shopify store optimization", "eBay marketplace services", "eBay listing optimization"],
    searchQuestions: ["What Shopify and eBay services are available?", "How is an e-commerce project scoped?"],
  },
  work: {
    title: "Shopify E-commerce Portfolio | Yousaf Abbas",
    description: "Explore clearly identified Shopify storefront concepts by Yousaf Abbas. Marketplace case studies are published only when approved work is available.",
    path: "/work",
    primaryKeyword: "Shopify storefront portfolio",
    relatedKeywords: ["Shopify theme concept", "e-commerce storefront design"],
    searchQuestions: ["Can I see Shopify storefront concepts?", "Are the portfolio projects client work?"],
  },
  skills: {
    title: "Shopify & eBay E-commerce Skills | Yousaf Abbas",
    description: "Explore Shopify theme and storefront technologies alongside eBay marketplace service capabilities.",
    path: "/skills",
    primaryKeyword: "Shopify and eBay e-commerce skills",
    relatedKeywords: ["Shopify Liquid theme development", "eBay listing optimization", "e-commerce UI/UX"],
    searchQuestions: ["Which technologies support Shopify themes?", "What marketplace services does Yousaf Abbas focus on?"],
  },
  process: {
    title: "Shopify & eBay E-commerce Project Process",
    description: "Understand how Shopify storefront and eBay marketplace projects are scoped, reviewed and delivered.",
    path: "/process",
    primaryKeyword: "Shopify and eBay project process",
    relatedKeywords: ["Shopify development process", "eBay listing workflow", "e-commerce project planning"],
    searchQuestions: ["How does a Shopify project begin?", "How are eBay service tasks scoped?"],
  },
  testimonials: {
    title: "Client Testimonials | Yousaf Abbas",
    description: "Approved client feedback about Shopify and eBay e-commerce work will appear here when available.",
    path: "/testimonials",
    primaryKeyword: "Yousaf Abbas client testimonials",
    relatedKeywords: ["Shopify client feedback", "eBay marketplace service reviews"],
    searchQuestions: ["Where can I read approved client feedback?"],
  },
  faq: {
    title: "Shopify & eBay E-commerce FAQs",
    description: "Answers to common questions about Shopify services, eBay marketplace support, project scope, pricing and timelines.",
    path: "/faq",
    primaryKeyword: "Shopify and eBay services FAQ",
    relatedKeywords: ["Shopify service pricing", "eBay listing support", "e-commerce project timeline"],
    searchQuestions: ["What does Shopify service scope include?", "Can eBay search placement or sales be guaranteed?"],
  },
  contact: {
    title: "Contact Yousaf Abbas | Shopify & eBay E-commerce",
    description: "Contact Yousaf Abbas to discuss Shopify storefront work or eBay marketplace services and agree a suitable project scope.",
    path: "/contact",
    primaryKeyword: "Contact Shopify and eBay e-commerce specialist",
    relatedKeywords: ["Shopify project quote", "eBay marketplace support", "e-commerce consultation"],
    searchQuestions: ["How can I discuss a Shopify or eBay project?", "How do I request an e-commerce quote?"],
  },
  blog: {
    title: "Shopify & eBay E-commerce Insights | YA.",
    description: "Explore approved educational content about Shopify and eBay e-commerce. Draft articles remain unpublished until approved.",
    path: "/blog",
    primaryKeyword: "Shopify and eBay e-commerce guides",
    relatedKeywords: ["Shopify theme guidance", "eBay listing information", "marketplace operations"],
    searchQuestions: ["Where can I find Shopify and eBay e-commerce guides?"],
  },
} satisfies Record<string, PageSeo>;

export type PageSeoKey = keyof typeof pageSeo;
