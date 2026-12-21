import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import {
  getActiveFAQs,
} from "@/content/faq";

import {
  faqPageHero,
} from "@/content/faq-page";

import FAQExplorer from "./components/FAQExplorer";

export default function FAQPage() {
  const items = getActiveFAQs();

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        align="center"
        content={faqPageHero}
        breadcrumbs={[
          { label: "FAQ" },
        ]}
      />

      <PageSection
        id="faq-explorer"
        labelledBy="faq-explorer-heading"
        spacing="compact"
      >
        <PageReveal>
          <PageSectionHeading
            id="faq-explorer-heading"
            eyebrow="01 / SHOPIFY & EBAY FAQ"
            title="Clear answers."
            accent="Better-informed projects."
            description="Browse Shopify services, eBay marketplace support, pricing, project process and communication topics."
          />

          <div data-internal-reveal>
            <FAQExplorer items={items} />
          </div>
        </PageReveal>
      </PageSection>

      <PageCTA
        id="faq-contact"
        title="Still have a question?"
        description="Share the Shopify or eBay context and the question you need answered."
        actions={[
          {
            label: "Get in Touch",
            href: "/contact?mode=brief",
            variant: "primary",
          },
          {
            label: "Project Process",
            href: "/process",
            variant: "secondary",
          },
        ]}
      />
    </PageShell>
  );
}
