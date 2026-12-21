interface SkillsCounterProps {
  total: number;
}

import styles from "./skills-filters.module.css";

export default function SkillsCounter({
  total,
}: SkillsCounterProps) {
  return (
    <div
      className={styles.counter}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className={styles.counterNumber}>
        {String(total).padStart(2, "0")}
      </span>

      <span className={styles.counterLabel}>
        {total === 1
          ? "Technology"
          : "Technologies"}
      </span>
    </div>
  );
}
