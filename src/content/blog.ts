import type {
  BlogArticle,
  BlogCategory,
} from "@/types/blog";

import {
  isBlogPublished,
} from "@/config/blog-publication";

export const blogCategories: Record<
  BlogCategory,
  string
> = {
  shopify: "Shopify",
  ebay: "eBay",
  ecommerce: "E-commerce",
  "marketplace-management": "Marketplace Management",
  "ecommerce-seo": "E-commerce SEO",
  "store-optimization": "Store Optimization",
};

export const blogCategoryOrder: readonly BlogCategory[] = [
  "shopify",
  "ebay",
  "ecommerce",
  "marketplace-management",
  "ecommerce-seo",
  "store-optimization",
];

export const blogArticles:
  readonly BlogArticle[] = [
  {
    id: "blog-01",
    slug: "improve-shopify-store-performance",
    title: "How to Improve Your Shopify Store's Performance",
    excerpt:
      "Explore practical approaches to image optimization, theme efficiency and a smoother shopping experience.",
    category: "shopify",
    tags: [
      "Shopify",
      "Core Web Vitals",
      "Performance",
    ],
    author: null,
    publishedAt: null,
    updatedAt: null,
    cover: {
      src: "/images/blog/shopify-performance.jpg",
      alt: "Illustrative laptop workspace",
      temporary: true,
    },
    sections: [],
    sources: [],
    featured: true,
    status: "draft",
    approvedForPublication: false,
    enabled: true,
    order: 1,
    seo: {
      title: "How to Improve Shopify Store Performance",
      description:
        "A planned guide to Shopify theme performance, image optimization and Core Web Vitals.",
      primaryKeyword: "Shopify speed optimization",
      relatedKeywords: [
        "Shopify performance",
        "Core Web Vitals",
      ],
      searchQuestions: [
        "How can I make my Shopify store faster?",
      ],
    },
  },
  {
    id: "blog-02",
    slug: "shopify-store-design-principles",
    title: "Essential Shopify Store Design Principles",
    excerpt:
      "A closer look at product presentation, storefront navigation and customer-focused e-commerce design.",
    category: "shopify",
    tags: [
      "Shopify",
      "E-commerce",
      "Store Design",
    ],
    author: null,
    publishedAt: null,
    updatedAt: null,
    cover: {
      src: "/images/blog/shopify-design.jpg",
      alt: "Illustrative digital design workspace",
      temporary: true,
    },
    sections: [],
    sources: [],
    featured: false,
    status: "draft",
    approvedForPublication: false,
    enabled: true,
    order: 2,
    seo: {
      title: "Essential Shopify Store Design Principles",
      description:
        "A planned guide to Shopify storefront design and customer-focused shopping experiences.",
      primaryKeyword: "Shopify store design",
      relatedKeywords: [
        "E-commerce UX",
        "Shopify storefront design",
      ],
      searchQuestions: [
        "What makes a good Shopify store design?",
      ],
    },
  },
  {
    id: "blog-03",
    slug: "building-responsive-websites",
    title: "Responsive Shopify Storefront Design",
    excerpt:
      "Explore flexible layouts, accessible interfaces and development practices for different screen sizes.",
    category: "shopify",
    tags: [
      "Responsive Design",
      "CSS",
      "Frontend",
    ],
    author: null,
    publishedAt: null,
    updatedAt: null,
    cover: {
      src: "/images/blog/responsive-websites.jpg",
      alt: "Illustrative Shopify storefront workspace",
      temporary: true,
    },
    sections: [],
    sources: [],
    featured: false,
    status: "draft",
    approvedForPublication: false,
    enabled: true,
    order: 3,
    seo: {
      title: "Responsive Shopify Storefront Design",
      description:
        "A planned guide to responsive Shopify storefront layouts and accessible interface practices.",
      primaryKeyword: "Responsive Shopify storefront design",
      relatedKeywords: [
        "Mobile-first development",
        "Responsive CSS",
      ],
      searchQuestions: [
        "How can a Shopify storefront adapt to mobile screens?",
      ],
    },
  },
  {
    id: "blog-04",
    slug: "ecommerce-user-experience",
    title: "Designing a Better Shopify Shopping Experience",
    excerpt:
      "Understand how clear interfaces, thoughtful navigation and consistent design can support customer journeys.",
    category: "shopify",
    tags: [
      "UI/UX",
      "E-commerce",
      "Accessibility",
    ],
    author: null,
    publishedAt: null,
    updatedAt: null,
    cover: {
      src: "/images/blog/ecommerce-ux.jpg",
      alt: "Illustrative interface design workspace",
      temporary: true,
    },
    sections: [],
    sources: [],
    featured: false,
    status: "draft",
    approvedForPublication: false,
    enabled: true,
    order: 4,
    seo: {
      title: "Designing a Better Shopify Shopping Experience",
      description:
        "A planned guide to customer-focused Shopify storefront interfaces and accessible design.",
      primaryKeyword: "Shopify store user experience",
      relatedKeywords: [
        "E-commerce UX",
        "Customer journey",
      ],
      searchQuestions: [
        "How can I improve Shopify storefront usability?",
      ],
    },
  },
  {
    id: "blog-05",
    slug: "technical-seo-for-modern-websites",
    title: "Technical SEO for Shopify Stores",
    excerpt:
      "Explore crawlability, metadata, structured data and the search foundations for Shopify storefronts.",
    category: "shopify",
    tags: [
      "Technical SEO",
      "Structured Data",
      "Next.js",
    ],
    author: null,
    publishedAt: null,
    updatedAt: null,
    cover: {
      src: "/images/blog/technical-seo.jpg",
      alt: "Illustrative technical development workspace",
      temporary: true,
    },
    sections: [],
    sources: [],
    featured: false,
    status: "draft",
    approvedForPublication: false,
    enabled: true,
    order: 5,
    seo: {
      title: "Technical SEO for Shopify Stores",
      description:
        "A planned guide to crawlability, metadata and technical SEO foundations for Shopify stores.",
      primaryKeyword: "Shopify technical SEO",
      relatedKeywords: [
        "Next.js SEO",
        "Structured data",
      ],
      searchQuestions: [
        "What is technical SEO?",
      ],
    },
  },
  {
    id: "blog-06",
    slug: "seo-geo-aeo-explained",
    title: "E-commerce Search Visibility: SEO, GEO and AEO",
    excerpt:
      "Explore search visibility concepts for Shopify and eBay e-commerce content.",
    category: "shopify",
    tags: [
      "SEO",
      "GEO",
      "AEO",
      "AI Search",
    ],
    author: null,
    publishedAt: null,
    updatedAt: null,
    cover: {
      src: "/images/blog/ai-search.jpg",
      alt: "Illustrative digital research workspace",
      temporary: true,
    },
    sections: [],
    sources: [],
    featured: false,
    status: "draft",
    approvedForPublication: false,
    enabled: true,
    order: 6,
    seo: {
      title: "SEO, GEO and AEO Explained",
      description:
        "A planned introduction to traditional search, generative search and answer-focused optimization.",
      primaryKeyword: "SEO GEO AEO",
      relatedKeywords: [
        "AI search visibility",
        "Answer engine optimization",
      ],
      searchQuestions: [
        "What is the difference between SEO, GEO and AEO?",
      ],
    },
  },
];

export function getPublishedArticles():
  BlogArticle[] {
  return blogArticles
    .filter(article =>
      article.enabled &&
      article.status === "published" &&
      article.approvedForPublication &&
      Boolean(article.author) &&
      Boolean(article.publishedAt) &&
      article.sections.some(section =>
        section.paragraphs.some(
          paragraph => paragraph.trim().length > 0
        )
      ) &&
      isBlogPublished(article.slug)
    )
    .sort((a, b) => a.order - b.order);
}

export function getPreviewArticles():
  BlogArticle[] {
  return blogArticles
    .filter(article =>
      article.enabled &&
      article.status === "draft"
    )
    .sort((a, b) => a.order - b.order);
}

export function getArticleBySlug(
  slug: string
): BlogArticle | undefined {
  return getPublishedArticles().find(
    article => article.slug === slug
  );
}
