import { CheckCircle2 } from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import type {
  ServicePageItem,
} from "@/types/services-page";

import styles from "../service-detail.module.css";

export default function ServiceDeliverables({
  service,
}: {
  service: ServicePageItem;
}) {
  return (
    <PageSection
      id="deliverables"
      labelledBy="deliverables-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="deliverables-heading"
          eyebrow="03 / SERVICE DELIVERABLES"
          title="What you"
          accent="can expect."
          description="The final deliverables are confirmed according to your agreed project scope."
        />

        <div className={styles.deliverables}>
          {service.deliverables.map((item, index) => (
            <article
              key={item}
              className={styles.deliverableCard}
              data-internal-reveal
            >
              <div className={styles.cardTop}>
                <CheckCircle2
                  size={25}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <span className={styles.microLabel}>
                  0{index + 1}
                </span>
              </div>

              <h3>{item}</h3>
            </article>
          ))}
        </div>

        <div
          className={styles.technologyPanel}
          data-internal-reveal
        >
          <h3>Related technologies</h3>

          <ul className={styles.tags}>
            {service.technologies.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </PageReveal>
    </PageSection>
  );
}