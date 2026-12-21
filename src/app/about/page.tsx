import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  AboutPage,
} from "@/features/about-page";

export const metadata: Metadata =
  createPageMetadata({
    ...pageSeo.about,
    title: "About Yousaf Abbas | Shopify & eBay E-commerce Specialist",
    description:
      "Meet Yousaf Abbas, a Shopify & eBay E-commerce Specialist focused on Shopify storefronts and eBay marketplace services.",
    path: "/about",
  });

export default function AboutRoute() {
  return <AboutPage />;
}
