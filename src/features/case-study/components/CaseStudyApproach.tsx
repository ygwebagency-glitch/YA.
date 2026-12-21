import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import type {
  CaseStudyStep,
} from "@/types/case-study";

import styles from "../case-study.module.css";

export default function CaseStudyApproach({
  steps,
  isConcept,
}: {
  steps: readonly CaseStudyStep[];
  isConcept: boolean;
}) {
  return (
    <PageSection
      id="project-approach"
      labelledBy="project-approach-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="project-approach-heading"
          eyebrow={isConcept ? "PROPOSED IMPLEMENTATION" : "PROJECT APPROACH"}
          title={isConcept ? "From concept" : "From brief"}
          accent={isConcept ? "to a build plan." : "to delivery."}
          description={isConcept
            ? "This sequence describes a proposed approach for the concept; it is not a record of completed client implementation."
            : "The project approach and implementation stages relevant to the completed work."}
        />

        <ol className={styles.timeline}>
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={styles.timelineItem}
              data-internal-reveal
            >
              <span
                className={styles.timelineNumber}
                aria-hidden="true"
              >
                0{index + 1}
              </span>

              <div className={styles.timelineCard}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </PageReveal>
    </PageSection>
  );
}
