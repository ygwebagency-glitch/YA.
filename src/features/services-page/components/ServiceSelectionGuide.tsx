import { ArrowUpRight } from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import {
  getActiveServicePages,
} from "@/content/services-page";

import styles from "../services-page.module.css";

export default function ServiceSelectionGuide() {
  const services = getActiveServicePages();

  return (
    <PageSection
      id="service-guide"
      labelledBy="service-guide-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="service-guide-heading"
          eyebrow="03 / FIND YOUR SOLUTION"
          title="What does your"
          accent="business need?"
          description="Choose the requirement that best describes your current project."
        />

        <div className={styles.guide}>
          {services.map(service => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className={styles.guideRow}
              data-internal-reveal
            >
              <span className={styles.guideNumber}>
                {service.number}
              </span>

              <span className={styles.guideRequirement}>
                {service.requirement}
              </span>

              <span className={styles.guideSolution}>
                {service.shortTitle}
              </span>

              <ArrowUpRight
                size={20}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </PageReveal>
    </PageSection>
  );
}