import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  PortfolioPage,
} from "@/features/portfolio-page";

export const metadata: Metadata =
  createPageMetadata({
    ...pageSeo.work,

    title: "Shopify E-commerce Portfolio",

    description:
      "Explore clearly identified Shopify storefront concepts by Yousaf Abbas. Marketplace case studies are published only when approved work is available.",

    path: "/work",
  });

export default function WorkRoute() {
  return <PortfolioPage />;
}
