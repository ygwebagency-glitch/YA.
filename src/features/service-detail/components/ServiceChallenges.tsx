import { ArrowRight } from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import type {
  ServiceChallenge,
} from "@/types/service-detail";

import styles from "../service-detail.module.css";

export default function ServiceChallenges({
  items,
}: {
  items: readonly ServiceChallenge[];
}) {
  return (
    <PageSection
      id="challenges"
      labelledBy="challenges-heading"
    >
      <PageReveal>
        <PageSectionHeading
          id="challenges-heading"
          eyebrow="02 / PROBLEMS & SOLUTIONS"
          title="From challenges"
          accent="to clarity."
          description="Practical solutions to common business and website requirements."
        />

        <div className={styles.challenges}>
          {items.map((item, index) => (
            <article
              key={item.problem}
              className={styles.challengeRow}
              data-internal-reveal
            >
              <div className={styles.problem}>
                <span className={styles.microLabel}>
                  0{index + 1} / CHALLENGE
                </span>

                <h3>{item.problem}</h3>
              </div>

              <ArrowRight
                className={styles.challengeArrow}
                size={24}
                aria-hidden="true"
              />

              <div className={styles.solution}>
                <span className={styles.microLabel}>
                  THE APPROACH
                </span>

                <h3>{item.solution}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </PageReveal>
    </PageSection>
  );
}