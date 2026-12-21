import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { ServiceItem } from "@/types/services";

import ServiceCardIcon from "./ServiceCardIcon";
import ServiceCardImage from "./ServiceCardImage";
import ServiceCardFeatures from "./ServiceCardFeatures";
import ServiceTechnologies from "./ServiceTechnologies";

import baseStyles from "../services.module.css";
import styles from "./service-card.module.css";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  total: number;
  active?: boolean;
}

export default function ServiceCard({
  service,
  index,
  total,
  active = false,
}: ServiceCardProps) {
  const titleId = `service-title-${service.id}`;

  return (
    <article
      id={`service-card-${service.id}`}
      className={`${baseStyles.card} ${styles.serviceCard}`}
      aria-labelledby={titleId}
      data-service-card
      data-service-id={service.id}
      data-service-index={index}
      data-active={active}
    >
      <div
        className={styles.cardGlow}
        aria-hidden="true"
      />

      <div className={styles.cardHeader}>
        <div className={styles.headerIdentity}>
          <ServiceCardIcon icon={service.icon} />

          <div className={styles.headerText}>
            <span className={styles.serviceLabel}>
              SERVICE / {service.number}
            </span>

            <span className={styles.category}>
              {service.category}
            </span>
          </div>
        </div>

        <span
          className={styles.largeNumber}
          aria-hidden="true"
        >
          {service.number}
        </span>
      </div>

      <ServiceCardImage service={service} />

      <div className={styles.cardContent}>
        <div className={styles.introduction}>
          <h3
            id={titleId}
            className={styles.title}
          >
            {service.title}
          </h3>

          <p className={styles.description}>
            {service.description}
          </p>
        </div>

        <div
          className={styles.divider}
          aria-hidden="true"
        />

        <ServiceCardFeatures
          features={service.features}
        />

        <ServiceTechnologies
          technologies={service.technologies}
        />
      </div>

      <div className={styles.cardFooter}>
        <Link
          href={service.href}
          className={styles.exploreButton}
          aria-label={`Explore ${service.title}`}
          data-cursor="hover"
        >
          <span>Explore Service</span>

          <ArrowUpRight
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </Link>

        <span className={styles.cardPosition}>
          {String(index + 1).padStart(2, "0")}
          <span> / </span>
          {String(total).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}
