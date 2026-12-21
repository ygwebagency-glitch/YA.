import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageCTA,
} from "@/components/internal-page";

import {
  servicesPageContent,
  getActiveServicePages,
} from "@/content/services-page";
import { serviceCategories } from "@/content/service-catalog";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ServiceEditorialCard from
  "./components/ServiceEditorialCard";

import ServiceSelectionGuide from
  "./components/ServiceSelectionGuide";

import ServiceCommitments from
  "./components/ServiceCommitments";

import styles from "./services-page.module.css";

export default function ServicesPage() {
  const services = getActiveServicePages();

  return (
    <PageShell>
      <PageHero
        typography="balanced"
        content={servicesPageContent.hero}
        breadcrumbs={[
          { label: "Services" },
        ]}
        align="center"
        heroClassName={styles.servicesHero}
        contentClassName={styles.servicesHeroContent}
        eyebrowClassName={styles.servicesEyebrow}
        descriptionClassName={styles.servicesDescription}
        actionsClassName={styles.servicesActions}
        titleClassName={styles.servicesHeroTitle}
        accentClassName={styles.servicesHeroAccent}
        breakAfterTitle
      />

      <PageSection
        id="service-catalog"
        labelledBy="service-catalog-heading"
      >
        <PageSectionHeading
          id="service-catalog-heading"
          eyebrow="02 / SPECIALIZED SERVICES"
          title="Two focused platforms."
          accent="Practical e-commerce support."
          description="Explore Shopify store development and optimization alongside eBay marketplace support, with project scope and deliverables agreed before work begins."
        />

        <nav className={styles.categoryLinks} aria-label="Service categories">
          {(["shopify", "ebay"] as const).map(id => {
            const category = serviceCategories[id];
            return (
              <Link key={id} href={category.landingPath} className={styles.categoryLink}>
                <span>{category.shortLabel}</span>
                <strong>{category.description}</strong>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className={styles.catalog}>
          {services.map((service, index) => (
            <ServiceEditorialCard
              key={service.id}
              service={service}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </PageSection>

      <ServiceSelectionGuide />

      <ServiceCommitments />

      <PageCTA
        id="services-contact"
        title="Not sure where to start?"
        description="Tell me about your business, existing website and project goals. We can discuss the most suitable development approach."
        actions={[
          {
            label: "Discuss Your Project",
            href: "/contact?mode=brief",
            variant: "primary",
          },
        ]}
      />
    </PageShell>
  );
}
