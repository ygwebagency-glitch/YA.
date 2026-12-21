import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  SkillsPage,
} from "@/features/skills-page";

export const metadata: Metadata =
  createPageMetadata({
    ...pageSeo.skills,

    title:
      "Shopify & eBay E-commerce Skills",

    description:
      "Explore Yousaf Abbas's Shopify storefront technologies and eBay marketplace service capabilities.",

    path: "/skills",
  });

export default function SkillsRoute() {
  return <SkillsPage />;
}
