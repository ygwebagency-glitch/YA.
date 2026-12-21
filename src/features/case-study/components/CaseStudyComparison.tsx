import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import type {
  ProjectItem,
} from "@/types/projects";

import CaseStudyImage from "./CaseStudyImage";

import styles from "../case-study.module.css";

export default function CaseStudyComparison({
  comparison,
}: {
  comparison: ProjectItem["comparison"];
}) {
  if (
    !comparison ||
    !comparison.enabled ||
    !comparison.verified ||
    !comparison.before ||
    !comparison.after ||
    comparison.before.temporary ||
    comparison.after.temporary
  ) {
    return null;
  }

  return (
    <PageSection
      id="project-comparison"
      labelledBy="project-comparison-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="project-comparison-heading"
          eyebrow="PROJECT COMPARISON"
          title="Before"
          accent="and after."
          description="Approved visual evidence of the project changes."
        />

        <div className={styles.comparison}>
          <div data-internal-reveal>
            <h3>Before</h3>
            <CaseStudyImage
              image={comparison.before}
            />
          </div>

          <div data-internal-reveal>
            <h3>After</h3>
            <CaseStudyImage
              image={comparison.after}
            />
          </div>
        </div>
      </PageReveal>
    </PageSection>
  );
}