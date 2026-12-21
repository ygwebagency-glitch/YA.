import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  getPreviewArticles,
} from "@/content/blog";

import type {
  BlogArticle,
} from "@/types/blog";

import {
  BlogArticlePage,
} from "@/features/blog-article";

export const metadata: Metadata = {
  title: "Development Article Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PreviewRoute() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  const concepts = getPreviewArticles();

  const base = concepts[0];

  if (!base) notFound();

  const article: BlogArticle = {
    ...base,

    title: "Building a Faster Shopify Store",

    excerpt:
      "An illustrative article for testing the YA. editorial layout, reading progress and navigation.",

    author: null,

    sections: [
      {
        id: "introduction",
        heading: "Introduction",
        paragraphs: [
          "A fast and usable storefront helps customers explore products without unnecessary friction. Performance should be considered alongside accessibility, visual design and business requirements.",
          "This development preview demonstrates how future educational articles will appear on the website. It is not a published case study or a verified client result.",
        ],
      },
      {
        id: "images",
        heading: "Optimize storefront images",
        paragraphs: [
          "Large image files can increase the amount of data a browser needs to download. Appropriate dimensions, responsive image delivery and efficient image formats can reduce unnecessary transfer.",
          "Product imagery should remain clear enough to communicate important product details. Optimization should balance visual quality with loading efficiency.",
        ],
        bullets: [
          "Use appropriately sized images.",
          "Review unnecessary image downloads.",
          "Preserve meaningful image alternatives.",
          "Test the experience on mobile devices.",
        ],
      },
      {
        id: "theme",
        heading: "Review theme and script performance",
        paragraphs: [
          "Review theme code, third-party applications and scripts before adding new storefront functionality.",
          "Changes should be measured rather than assumed to improve performance. Some functionality may be essential to the customer experience.",
        ],
        bullets: [
          "Review unused scripts.",
          "Avoid unnecessary duplicated functionality.",
          "Test essential customer interactions.",
        ],
      },
      {
        id: "measurement",
        heading: "Measure the actual experience",
        paragraphs: [
          "Performance measurement helps identify potential bottlenecks. Laboratory tests and real-user measurements provide different perspectives on the browsing experience.",
          "Review loading performance, interaction responsiveness and visual stability before and after meaningful changes.",
        ],
      },
      {
        id: "conclusion",
        heading: "Build with performance in mind",
        paragraphs: [
          "A thoughtful development process combines design, functionality, accessibility and performance. Improvements should be validated against the requirements of each project.",
          "This sample content remains development-only until a complete article is researched, reviewed and approved.",
        ],
      },
    ],

    sources: [
      {
        title: "Shopify - Theme performance best practices",
        url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance",
      },
      {
        title: "Web.dev - Web Vitals",
        url: "https://web.dev/articles/vitals",
      },
    ],
  };

  return (
    <BlogArticlePage
      article={article}
      articles={concepts}
      preview
    />
  );
}