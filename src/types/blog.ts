export type BlogCategory =
  | "shopify"
  | "ebay"
  | "ecommerce"
  | "marketplace-management"
  | "ecommerce-seo"
  | "store-optimization";

export type BlogStatus =
  | "draft"
  | "published"
  | "archived";

export type BlogFilter =
  | "all"
  | BlogCategory;

export type BlogSort =
  | "newest"
  | "oldest";

export interface BlogImage {
  src: string | null;
  alt: string;
  temporary: boolean;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface BlogSource {
  title: string;
  url: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  tags: readonly string[];

  author: string | null;

  publishedAt: string | null;
  updatedAt: string | null;

  cover: BlogImage;

  sections: readonly BlogSection[];
  sources: readonly BlogSource[];

  featured: boolean;
  status: BlogStatus;
  approvedForPublication: boolean;
  enabled: boolean;
  order: number;

  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    relatedKeywords: readonly string[];
    searchQuestions: readonly string[];
  };
}
