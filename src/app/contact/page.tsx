import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  ContactPage,
} from "@/features/contact-page";

export const metadata: Metadata =
  createPageMetadata({
    ...pageSeo.contact,

    title:
      "Contact Yousaf Abbas | Shopify & eBay E-commerce",

    description:
      "Contact Yousaf Abbas to discuss Shopify storefront services or eBay marketplace support and agree a suitable project scope.",

    path: "/contact",
  });

export default function ContactRoute({
  searchParams,
}: PageProps<"/contact">) {
  return (
    <ContactPage searchParams={searchParams} />
  );
}
