"use client";

import type {
  ProjectItem,
} from "@/types/projects";

import {
  usePortfolioExplorer,
} from "../hooks/usePortfolioExplorer";

import PortfolioToolbar from "./PortfolioToolbar";
import PortfolioCard from "./PortfolioCard";
import PortfolioEmpty from "./PortfolioEmpty";

import styles from "../portfolio-page.module.css";

export default function PortfolioExplorer({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const explorer =
    usePortfolioExplorer(projects);

  const featuredId =
    explorer.view === "grid" &&
    explorer.category === "all" &&
    !explorer.query.trim() &&
    explorer.sort === "featured"
      ? explorer.visible.find(
          project => project.featured
        )?.id
      : undefined;

  return (
    <div className={styles.explorer}>
      <PortfolioToolbar
        query={explorer.query}
        category={explorer.category}
        sort={explorer.sort}
        view={explorer.view}
        counts={explorer.counts}
        onQueryChange={explorer.changeQuery}
        onCategoryChange={explorer.changeCategory}
        onSortChange={explorer.changeSort}
        onViewChange={explorer.setView}
      />

      <div className={styles.resultsHeader}>
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <strong>
            {String(explorer.total).padStart(2, "0")}
          </strong>

          {" "}
          {explorer.total === 1
            ? "PROJECT"
            : "PROJECTS"}

          {" / SELECTED COLLECTION"}
        </p>

        <span>
          Showing {explorer.visible.length}
          {" of "}
          {explorer.total}
        </span>
      </div>

      {explorer.visible.length ? (
        <div
          className={styles.projectGrid}
          data-view={explorer.view}
        >
          {explorer.visible.map(project => (
            <PortfolioCard
              key={project.id}
              project={project}
              featured={project.id === featuredId}
            />
          ))}
        </div>
      ) : (
        <PortfolioEmpty
          onReset={explorer.reset}
          category={explorer.category}
          query={explorer.query}
        />
      )}

      {explorer.hasMore && (
        <div className={styles.loadMore}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={explorer.loadMore}
          >
            Load More Projects
          </button>
        </div>
      )}
    </div>
  );
}
