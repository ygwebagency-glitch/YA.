"use client";

import {
  Search,
  X,
} from "lucide-react";

import styles from "../testimonials-page.module.css";

interface ReviewFiltersProps {
  query: string;
  category: string | null;
  categories: readonly string[];

  onQueryChange:
    (value: string) => void;

  onCategoryChange:
    (value: string | null) => void;
}

export default function ReviewFilters({
  query,
  category,
  categories,
  onQueryChange,
  onCategoryChange,
}: ReviewFiltersProps) {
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
          aria-label="Search client feedback"
          placeholder="Search clients, projects or feedback..."
          value={query}
          onChange={event =>
            onQueryChange(event.target.value)
          }
        />

        {query && (
          <button
            type="button"
            className={styles.clearButton}
            aria-label="Clear review search"
            onClick={() => onQueryChange("")}
          >
            <X
              size={18}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      <div
        className={styles.filters}
        role="group"
        aria-label="Filter feedback by project"
      >
        <button
          type="button"
          className={styles.filter}
          aria-pressed={category === null}
          onClick={() => onCategoryChange(null)}
        >
          All Feedback
        </button>

        {categories.map(item => (
          <button
            key={item}
            type="button"
            className={styles.filter}
            aria-pressed={category === item}
            onClick={() =>
              onCategoryChange(item)
            }
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}