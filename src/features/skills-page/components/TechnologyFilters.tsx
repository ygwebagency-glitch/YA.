"use client";

import {
  Search,
  X,
} from "lucide-react";

import type {
  SkillFilterId,
} from "@/types/skills";

import styles from "../skills-page.module.css";

const filters: readonly {
  id: SkillFilterId;
  label: string;
}[] = [
  { id: "all", label: "All Technologies" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "frontend", label: "Frontend" },
  { id: "animation", label: "Animation" },
  { id: "tools", label: "Tools" },
];

interface TechnologyFiltersProps {
  query: string;
  category: SkillFilterId;

  counts: Record<SkillFilterId, number>;

  onQueryChange: (value: string) => void;

  onCategoryChange:
    (value: SkillFilterId) => void;
}

export default function TechnologyFilters({
  query,
  category,
  counts,
  onQueryChange,
  onCategoryChange,
}: TechnologyFiltersProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchField}>
        <Search
          size={20}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <input
          type="search"
          aria-label="Search technologies"
          placeholder="Search technologies or applications..."
          value={query}
          onChange={event =>
            onQueryChange(event.target.value)
          }
        />

        {query && (
          <button
            type="button"
            className={styles.clearButton}
            aria-label="Clear technology search"
            onClick={() => onQueryChange("")}
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <div
        className={styles.filters}
        role="group"
        aria-label="Filter technologies"
      >
        {filters.map(filter => (
          <button
            key={filter.id}
            type="button"
            className={styles.filter}
            aria-pressed={category === filter.id}
            data-active={category === filter.id}
            onClick={() =>
              onCategoryChange(filter.id)
            }
          >
            {filter.label}

            <span>{counts[filter.id]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}