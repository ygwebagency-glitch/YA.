"use client";

import type {
  ProjectFilter,
} from "@/types/projects";

import type {
  WorkFilterId,
} from "../hooks/useWorkFilters";

import WorkFilterButton from "./WorkFilterButton";

import styles from "./work-filters.module.css";

interface WorkFiltersProps {
  filters: ProjectFilter[];
  activeFilter: WorkFilterId;
  counts: Record<WorkFilterId, number>;
  total: number;
  onSelect: (filter: WorkFilterId) => void;
}

export default function WorkFilters({
  filters,
  activeFilter,
  counts,
  total,
  onSelect,
}: WorkFiltersProps) {
  return (
    <div
      className={styles.filters}
      data-work-filters
      data-work-reveal
    >
      <div
        className={styles.filterGroup}
        role="group"
        aria-label="Filter projects by category"
      >
        {filters.map((filter) => (
          <WorkFilterButton
            key={filter.id}
            filter={filter}
            active={activeFilter === filter.id}
            count={counts[filter.id]}
            onSelect={onSelect}
          />
        ))}
      </div>

      <div
        className={styles.results}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <span
          className={styles.resultsNumber}
        >
          {String(total).padStart(2, "0")}
        </span>

        <span>
          {total === 1 ? "Project" : "Projects"}
        </span>
      </div>
    </div>
  );
}
