import { Suspense } from "react";

import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import {
  getActiveServicePages,
} from "@/content/services-page";
import { serviceCategories } from "@/content/service-catalog";

import {
  contactExpectations,
} from "@/content/contact-page";

import type {
  ContactServiceOption,
} from "@/types/contact-page";

import ContactHub from "./components/ContactHub";

import ContactChannels from
  "./components/ContactChannels";

import styles from "./contact-page.module.css";

type ContactSearchParams =
  PageProps<"/contact">["searchParams"];

async function ContactHubContent({
  searchParams,
  services,
}: {
  searchParams: ContactSearchParams;
  services: readonly ContactServiceOption[];
}) {
  const query = await searchParams;

  return (
    <ContactHub
      services={services}
      requestedMode={query.mode}
      requestedCategory={query.category}
      requestedService={query.service}
    />
  );
}

function ContactHubFallback() {
  return (
    <div
      className={styles.hub}
      role="status"
      aria-live="polite"
    >
      <span className={styles.micro}>
        Loading contact options...
      </span>
    </div>
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: ContactSearchParams;
}) {
  const services = [
    ...getActiveServicePages().map(service => ({
      id: service.slug,
      label: service.title,
      categoryId: service.categoryId,
    })),
    {
      id: "shopify-request",
      label: `Other ${serviceCategories.shopify.shortLabel} scope to discuss`,
      categoryId: "shopify" as const,
    },
    {
      id: "ebay-request",
      label: `${serviceCategories.ebay.shortLabel} marketplace scope to discuss`,
      categoryId: "ebay" as const,
    },
  ];

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        align="center"
        breadcrumbs={[
          { label: "Contact" },
        ]}
        content={{
          eyebrow: "LET'S WORK TOGETHER",

          title: "Let's talk e-commerce.",

          accent: "Your next move starts here.",

          description:
            "Looking for Shopify or eBay e-commerce support? Share your requirements, request a project quote or arrange a consultation.",

          actions: [
            {
              label: "Start a Project",
              href: "#contact-hub",
              variant: "primary",
            },
            {
              label: "Explore My Work",
              href: "/work",
              variant: "secondary",
            },
          ],
        }}
        heroClassName={styles.contactHero}
        contentClassName={styles.contactHeroContent}
        eyebrowClassName={styles.contactEyebrow}
        descriptionClassName={styles.contactHeroDescription}
        actionsClassName={styles.contactHeroActions}
        titleClassName={styles.contactHeroTitle}
        accentClassName={styles.contactHeroAccent}
      />

      <PageSection
        id="contact-hub"
        spacing="compact"
      >
        <PageReveal>
          <div
            className={styles.contactLayout}
            data-internal-reveal
          >
            <ContactChannels />

            <Suspense fallback={
              <ContactHubFallback />
            }>
              <ContactHubContent
                searchParams={searchParams}
                services={services}
              />
            </Suspense>
          </div>
        </PageReveal>
      </PageSection>

      <PageSection
        id="contact-next-steps"
        labelledBy="contact-next-steps-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="contact-next-steps-heading"
            eyebrow="WHAT HAPPENS NEXT"
            title="From conversation"
            accent="to collaboration."
            description="A straightforward starting point for your Shopify or eBay project."
          />

          <div className={styles.expectations}>
            {contactExpectations.map(
              (item, index) => (
                <article
                  key={item.title}
                  className={styles.expectation}
                  data-internal-reveal
                >
                  <span className={styles.micro}>
                    0{index + 1} / STEP
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </article>
              )
            )}
          </div>
        </PageReveal>
      </PageSection>

      <PageCTA
        id="contact-faq"
        title="Have questions before getting started?"
        description="Explore common questions about Shopify, eBay, pricing and project collaboration."
        actions={[
          {
            label: "Explore FAQs",
            href: "/faq",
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
