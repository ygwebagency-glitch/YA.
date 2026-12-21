import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import {
  getPublishedTestimonials,
} from "@/content/testimonials";

import {
  testimonialsPageContent,
} from "@/content/testimonials-page";

import TestimonialSpotlight from
  "@/features/testimonials/components/TestimonialSpotlight";

import {
  isDisplayableReview,
} from "./review.utils";

import ReviewExplorer from
  "./components/ReviewExplorer";

import ReviewEmptyState from
  "./components/ReviewEmptyState";

import CollaborationValues from
  "./components/CollaborationValues";

import styles from "./testimonials-page.module.css";

export default function TestimonialsPage() {
  const published =
    getPublishedTestimonials()
      .filter(isDisplayableReview);

  const items = published;

  const featured = items.filter(
    item => item.featured
  );

  const spotlight = (
    featured.length ? featured : items
  ).slice(0, 5);

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        align="center"
        breadcrumbs={[
          { label: "Testimonials" },
        ]}
        content={{
          ...testimonialsPageContent.hero,

          actions: [
            {
              label: "Explore My Work",
              href: "/work",
              variant: "primary",
            },
            {
              label: "How I Work",
              href: "/process",
              variant: "secondary",
            },
          ],
        }}
      />

      {items.length ? (
        <>
          <PageSection
            id="client-spotlight"
            labelledBy="client-spotlight-heading"
            spacing="compact"
          >
            <PageReveal>
              <PageSectionHeading
                id="client-spotlight-heading"
                eyebrow="01 / CLIENT SPOTLIGHT"
                title="Experiences"
                accent="worth sharing."
                align="center"
              />

              <div
                className={styles.spotlight}
                data-internal-reveal
              >
                <TestimonialSpotlight
                  items={spotlight}
                  preview={false}
                />
              </div>
            </PageReveal>
          </PageSection>

          <PageSection
            id="client-feedback"
            labelledBy="client-feedback-heading"
            divided
          >
            <PageReveal>
              <PageSectionHeading
                id="client-feedback-heading"
                eyebrow="02 / CLIENT FEEDBACK"
                title="Every experience"
                accent="matters."
                description="Explore genuine client feedback only when it has been approved for publication."
              />

              <div data-internal-reveal>
                <ReviewExplorer
                  items={items}
                  preview={false}
                />
              </div>
            </PageReveal>
          </PageSection>
        </>
      ) : (
        <PageSection
          id="client-feedback"
          spacing="compact"
        >
          <PageReveal>
            <ReviewEmptyState />
          </PageReveal>
        </PageSection>
      )}

      <PageSection
        id="collaboration-values"
        labelledBy="collaboration-values-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="collaboration-values-heading"
            eyebrow="WORKING RELATIONSHIPS"
            title="Good work begins"
            accent="with collaboration."
            description="The principles guiding Shopify and eBay project collaboration."
          />

          <CollaborationValues />
        </PageReveal>
      </PageSection>

      <PageCTA
        id="testimonials-contact"
        title="Discuss a Shopify or eBay project."
        description="Share your business context and requirements to discuss a suitable next step."
        actions={[
          {
            label: "Start a Project",
            href: "/contact?mode=brief",
            variant: "primary",
          },
          {
            label: "Explore Services",
            href: "/services",
            variant: "secondary",
          },
        ]}
      />
    </PageShell>
  );
}
