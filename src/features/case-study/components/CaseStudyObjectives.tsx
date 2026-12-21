import { Target } from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import type {
  CaseStudyObjective,
} from "@/types/case-study";

import styles from "../case-study.module.css";

export default function CaseStudyObjectives({
  items,
}: {
  items: readonly CaseStudyObjective[];
}) {
  return (
    <PageSection
      id="project-objectives"
      labelledBy="project-objectives-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="project-objectives-heading"
          eyebrow="DESIGN OBJECTIVES"
          title="Every detail."
          accent="A clear purpose."
          description="The design and development goals behind this project concept."
        />

        <div className={styles.objectives}>
          {items.map((item, index) => (
            <article
              key={item.title}
              className={styles.objective}
              data-internal-reveal
            >
              <div className={styles.cardTop}>
                <Target
                  size={25}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <span className={styles.micro}>
                  0{index + 1}
                </span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </PageReveal>
    </PageSection>
  );
}