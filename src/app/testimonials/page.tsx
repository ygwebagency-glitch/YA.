import type { Metadata } from "next";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  pageSeo,
} from "@/lib/seo/page-seo";

import {
  getPublishedTestimonials,
} from "@/content/testimonials";

import {
  isDisplayableReview,
} from "@/features/testimonials-page/review.utils";

import {
  TestimonialsPage,
} from "@/features/testimonials-page";

const hasPublishedReviews =
  getPublishedTestimonials()
    .some(isDisplayableReview);

const baseMetadata = createPageMetadata({
  ...pageSeo.testimonials,

  title: "Client Testimonials & Experiences",

  description:
    "Explore approved client feedback about Shopify and eBay e-commerce work when available.",

  path: "/testimonials",
});

export const metadata: Metadata = {
  ...baseMetadata,

  ...(!hasPublishedReviews
    ? {
        robots: {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        },
      }
    : {}),
};

export default function TestimonialsRoute() {
  return <TestimonialsPage />;
}
