"use client";

import type {
  ProjectFilter,
} from "@/types/projects";

import styles from "./work-filters.module.css";

interface WorkFilterButtonProps {
  filter: ProjectFilter;
  active: boolean;
  count: number;
  onSelect: (
    id: ProjectFilter["id"]
  ) => void;
}

export default function WorkFilterButton({
  filter,
  active,
  count,
  onSelect,
}: WorkFilterButtonProps) {
  return (
    <button
      type="button"
      className={styles.filterButton}
      data-active={active}
      data-work-filter-button
      aria-pressed={active}
      onClick={() => onSelect(filter.id)}
    >
      <span
        className={styles.activeDot}
        aria-hidden="true"
      />

      <span>{filter.label}</span>

      <span className={styles.filterCount}>
        {String(count).padStart(2, "0")}
      </span>
    </button>
  );
}
