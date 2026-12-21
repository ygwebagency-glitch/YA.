import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import {
  getActiveServicePages,
} from "@/content/services-page";

import {
  isServicePublished,
} from "@/config/service-publication";

import type {
  ServicePageSlug,
} from "@/types/services-page";

import styles from "../service-detail.module.css";

export default function RelatedServices({
  currentSlug,
}: {
  currentSlug: ServicePageSlug;
}) {
  const services = getActiveServicePages()
    .filter(service =>
      service.slug !== currentSlug &&
      isServicePublished(service.slug)
    );

  if (!services.length) return null;

  return (
    <PageSection
      id="related-services"
      labelledBy="related-services-heading"
      spacing="compact"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="related-services-heading"
          eyebrow="07 / EXPLORE MORE"
          title="Other ways"
          accent="I can help."
        />

        <div className={styles.relatedGrid}>
          {services.map(service => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className={styles.relatedCard}
              data-internal-reveal
            >
              <div className={styles.cardTop}>
                <span className={styles.microLabel}>
                  {service.category}
                </span>

                <ArrowUpRight
                  size={22}
                  aria-hidden="true"
                />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Link>
          ))}
        </div>
      </PageReveal>
    </PageSection>
  );
}