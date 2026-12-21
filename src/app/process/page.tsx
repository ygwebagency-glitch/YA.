import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  ProcessPage,
} from "@/features/process-page";

export const metadata: Metadata =
  createPageMetadata({
    ...pageSeo.process,

    title:
      "Shopify & eBay E-commerce Project Process",

    description:
      "Explore how Shopify storefront and eBay marketplace work is scoped, reviewed and delivered around agreed requirements.",

    path: "/process",
  });

export default function ProcessRoute() {
  return <ProcessPage />;
}
