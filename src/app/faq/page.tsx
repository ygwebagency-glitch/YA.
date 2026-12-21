import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  FAQPage,
} from "@/features/faq-page";

export const metadata: Metadata =
  createPageMetadata({
    ...pageSeo.faq,

    title:
      "Shopify & eBay E-commerce FAQs",

    description:
      "Find answers about Shopify services, eBay marketplace support, project scope, pricing and timelines.",

    path: "/faq",
  });

export default function FAQRoute() {
  return <FAQPage />;
}
