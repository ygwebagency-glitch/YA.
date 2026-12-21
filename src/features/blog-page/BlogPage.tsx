import {
  PageShell,
  PageHero,
  PageSection,
  PageReveal,
} from "@/components/internal-page";

import {
  getPublishedArticles,
} from "@/content/blog";

import BlogExplorer from "./components/BlogExplorer";

import BlogNewsletter from "./components/BlogNewsletter";

export default function BlogPage() {
  const published = getPublishedArticles();

  const articles = published;

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        align="center"
        breadcrumbs={[
          { label: "Insights" },
        ]}
        content={{
          eyebrow: "INSIGHTS & KNOWLEDGE",

          title: "Ideas worth sharing.",

          accent: "Knowledge that creates impact.",

          description:
            "Explore Shopify storefront guidance, eBay marketplace operations, e-commerce user experience and search visibility.",

          actions: [
            {
              label: "Explore Insights",
              href: "#blog-explorer",
              variant: "primary",
            },
            {
              label: "Explore Services",
              href: "/services",
              variant: "secondary",
            },
          ],
        }}
      />

      <PageSection
        id="blog-explorer"
        spacing="compact"
      >
        <PageReveal>
          <div data-internal-reveal>
            <BlogExplorer
              articles={articles}
              preview={false}
            />
          </div>
        </PageReveal>
      </PageSection>

      <PageSection
        id="blog-newsletter"
        spacing="compact"
      >
        <PageReveal>
          <div data-internal-reveal>
            <BlogNewsletter />
          </div>
        </PageReveal>
      </PageSection>
    </PageShell>
  );
}
