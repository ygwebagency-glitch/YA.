import { Check, RotateCcw } from "lucide-react";

import type { SkillItem } from "@/types/skills";

import styles from "./skill-card.module.css";

interface SkillCardBackProps {
  skill: SkillItem;
}

export default function SkillCardBack({
  skill,
}: SkillCardBackProps) {
  return (
    <span
      className={`${styles.face} ${styles.back}`}
      aria-hidden="true"
    >
      <span className={styles.topRow}>
        <span className={styles.index}>
          PRACTICAL APPLICATIONS
        </span>

        <RotateCcw
          size={13}
          strokeWidth={1.6}
          className={styles.rotateIcon}
        />
      </span>

      <span className={styles.backName}>
        {skill.name}
      </span>

      <span className={styles.description}>
        {skill.description}
      </span>

      <span
        className={styles.applications}
      >
        {skill.applications.map(
          (application) => (
            <span
              key={application}
              className={styles.application}
            >
              <Check
                size={12}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <span>{application}</span>
            </span>
          )
        )}
      </span>
    </span>
  );
}
