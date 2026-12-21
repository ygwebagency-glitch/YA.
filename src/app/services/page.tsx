import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  ServicesPage,
} from "@/features/services-page";

export const metadata: Metadata =
  createPageMetadata({
    ...pageSeo.services,
    title: "Shopify & eBay E-commerce Services",
    description:
      "Explore Shopify storefront services and eBay marketplace support by Yousaf Abbas. Individual project scope is agreed before work begins.",
    path: "/services",
  });

export default function ServicesRoute() {
  return <ServicesPage />;
}
