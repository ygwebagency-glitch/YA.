import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import type {
  CaseStudyOutcome,
} from "@/types/case-study";

import styles from "../case-study.module.css";

export default function CaseStudyOutcomes({
  outcomes,
}: {
  outcomes: readonly CaseStudyOutcome[];
}) {
  const verified = outcomes.filter(
    item =>
      item.verified &&
      item.value.trim() &&
      item.methodology.trim()
  );

  if (!verified.length) return null;

  return (
    <PageSection
      id="project-outcomes"
      labelledBy="project-outcomes-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="project-outcomes-heading"
          eyebrow="PROJECT OUTCOMES"
          title="Measured"
          accent="improvements."
        />

        <div className={styles.outcomes}>
          {verified.map(item => (
            <article
              key={item.label}
              className={styles.outcome}
              data-internal-reveal
            >
              <strong>{item.value}</strong>
              <h3>{item.label}</h3>
              <p>{item.methodology}</p>
            </article>
          ))}
        </div>
      </PageReveal>
    </PageSection>
  );
}