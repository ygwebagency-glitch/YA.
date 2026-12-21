"use client";

import {
  SearchX,
} from "lucide-react";

import type {
  SkillItem,
} from "@/types/skills";

import {
  useTechnologyExplorer,
} from "../hooks/useTechnologyExplorer";

import TechnologyCard from "./TechnologyCard";

import TechnologyFilters from "./TechnologyFilters";

import styles from "../skills-page.module.css";

export default function TechnologyExplorer({
  skills,
}: {
  skills: readonly SkillItem[];
}) {
  const explorer =
    useTechnologyExplorer(skills);

  return (
    <div className={styles.explorer}>
      <TechnologyFilters
        query={explorer.query}
        category={explorer.category}
        counts={explorer.counts}
        onQueryChange={explorer.setQuery}
        onCategoryChange={explorer.setCategory}
      />

      <div className={styles.resultsHeader}>
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <strong>
            {String(
              explorer.filtered.length
            ).padStart(2, "0")}
          </strong>

          {" / TECHNOLOGIES"}
        </p>

        <span>
          Showing {explorer.filtered.length}
          {" of "}
          {skills.length}
        </span>
      </div>

      {explorer.filtered.length ? (
        <div className={styles.technologyGrid}>
          {explorer.filtered.map(skill => (
            <TechnologyCard
              key={skill.id}
              skill={skill}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <SearchX
            size={42}
            strokeWidth={1}
            aria-hidden="true"
          />

          <h3>No matching technologies.</h3>

          <p>
            Try another search term or select
            a different category.
          </p>

          <button
            type="button"
            className={styles.primaryButton}
            onClick={explorer.reset}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}