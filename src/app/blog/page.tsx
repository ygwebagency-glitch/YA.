import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  BlogPage,
} from "@/features/blog-page";

import {
  getPublishedArticles,
} from "@/content/blog";

const baseMetadata = createPageMetadata({
  ...pageSeo.blog,

  title:
    "Shopify & eBay E-commerce Insights",

  description:
    "Explore approved insights into Shopify storefronts and eBay marketplace operations. Draft articles remain unpublished until approved.",

  path: "/blog",
});

export const metadata: Metadata = {
  ...baseMetadata,

  ...(getPublishedArticles().length === 0
    ? {
        robots: {
          index: false,
          follow: true,
        },
      }
    : {}),
};

export default function BlogRoute() {
  return <BlogPage />;
}
