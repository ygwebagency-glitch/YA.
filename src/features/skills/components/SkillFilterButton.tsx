"use client";

import type {
  SkillFilter,
  SkillFilterId,
} from "@/types/skills";

import styles from "./skills-filters.module.css";

interface SkillFilterButtonProps {
  filter: SkillFilter;
  active: boolean;
  count: number;
  onSelect: (filter: SkillFilterId) => void;
}

export default function SkillFilterButton({
  filter,
  active,
  count,
  onSelect,
}: SkillFilterButtonProps) {
  return (
    <button
      type="button"
      className={styles.filterButton}
      data-active={active}
      data-skills-filter-button
      aria-pressed={active}
      disabled={count === 0 && !active}
      onClick={() => onSelect(filter.id)}
    >
      <span
        className={styles.activeDot}
        aria-hidden="true"
      />

      <span className={styles.filterLabel}>
        {filter.label}
      </span>

      <span className={styles.filterCount}>
        {String(count).padStart(2, "0")}
      </span>
    </button>
  );
}
