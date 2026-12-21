"use client";

import type {
  SkillFilter,
  SkillFilterId,
} from "@/types/skills";

import SkillFilterButton from "./SkillFilterButton";
import SkillsCounter from "./SkillsCounter";

import styles from "./skills-filters.module.css";

interface SkillsFiltersProps {
  filters: SkillFilter[];
  activeFilter: SkillFilterId;
  counts: Record<SkillFilterId, number>;
  total: number;
  onSelect: (filter: SkillFilterId) => void;
}

export default function SkillsFilters({
  filters,
  activeFilter,
  counts,
  total,
  onSelect,
}: SkillsFiltersProps) {
  return (
    <div
      className={styles.filters}
      data-skills-filters
      data-skills-reveal
    >
      <div
        className={styles.filterGroup}
        role="group"
        aria-label="Filter technologies by category"
      >
        {filters.map((filter) => (
          <SkillFilterButton
            key={filter.id}
            filter={filter}
            active={activeFilter === filter.id}
            count={counts[filter.id]}
            onSelect={onSelect}
          />
        ))}
      </div>

      <div className={styles.statusRow}>
        <span className={styles.statusLabel}>
          TECHNOLOGY STACK
        </span>

        <SkillsCounter total={total} />
      </div>
    </div>
  );
}
