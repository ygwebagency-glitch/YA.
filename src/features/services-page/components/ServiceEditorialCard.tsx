import { Check } from "lucide-react";

import {
  PageAction,
  PageReveal,
} from "@/components/internal-page";

import {
  isServicePublished,
} from "@/config/service-publication";

import type {
  ServicePageItem,
} from "@/types/services-page";

import ServiceArtwork from "./ServiceArtwork";

import styles from "../services-page.module.css";

export default function ServiceEditorialCard({
  service,
  reversed = false,
}: {
  service: ServicePageItem;
  reversed?: boolean;
}) {
  const headingId =
    `${service.slug}-heading`;

  const published =
    isServicePublished(service.slug);

  return (
    <article
      id={service.slug}
      aria-labelledby={headingId}
      className={styles.serviceArticle}
    >
      <PageReveal
        className={[
          styles.serviceGrid,
          reversed ? styles.reversed : "",
        ].filter(Boolean).join(" ")}
      >
        <div
          className={styles.mediaColumn}
          data-internal-reveal
        >
          <ServiceArtwork service={service} />
        </div>

        <div
          className={styles.serviceContent}
          data-internal-reveal
        >
          <p className={styles.eyebrow}>
            {service.number} / {service.category}
          </p>

          <h3
            id={headingId}
            className={styles.serviceTitle}
          >
            {service.title}
          </h3>

          <p className={styles.description}>
            {service.description}
          </p>

          <p className={styles.audience}>
            <strong>Ideal for:</strong>{" "}
            {service.audience}
          </p>

          <ul className={styles.deliverables}>
            {service.deliverables.map(item => (
              <li key={item}>
                <Check
                  size={16}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <ul
            className={styles.technologies}
            aria-label="Related technologies"
          >
            {service.technologies.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className={styles.serviceActions}>
            {published ? (
              <PageAction
                label={`Explore ${service.shortTitle}`}
                href={`/services/${service.slug}`}
              />
            ) : (
              <PageAction
                label={`Discuss ${service.shortTitle}`}
                href="/#contact"
              />
            )}

            <span className={styles.quoteNote}>
              Project-based quotation
            </span>
          </div>
        </div>
      </PageReveal>
    </article>
  );
}