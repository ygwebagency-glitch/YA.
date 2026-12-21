"use client";

import {
  SearchX,
} from "lucide-react";

import type {
  Testimonial,
} from "@/types/testimonials";

import {
  useReviewExplorer,
} from "../hooks/useReviewExplorer";

import ReviewCard from "./ReviewCard";

import ReviewFilters from "./ReviewFilters";

import styles from "../testimonials-page.module.css";

export default function ReviewExplorer({
  items,
  preview = false,
}: {
  items: readonly Testimonial[];
  preview?: boolean;
}) {
  const explorer =
    useReviewExplorer(items);

  return (
    <div className={styles.explorer}>
      {preview && (
        <div className={styles.previewNotice}>
          Development preview only.
          These placeholders are not genuine
          client testimonials.
        </div>
      )}

      <ReviewFilters
        query={explorer.query}
        category={explorer.category}
        categories={explorer.categories}
        onQueryChange={explorer.setQuery}
        onCategoryChange={explorer.setCategory}
      />

      <div className={styles.resultsHeader}>
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {explorer.filtered.length}
          {" / "}
          {preview
            ? "PREVIEW ITEMS"
            : "CLIENT EXPERIENCES"}
        </p>

        <span>
          Showing {explorer.filtered.length}
          {" of "}
          {items.length}
        </span>
      </div>

      {explorer.filtered.length ? (
        <div className={styles.reviewGrid}>
          {explorer.filtered.map(item => (
            <ReviewCard
              key={item.id}
              item={item}
              preview={preview}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <SearchX
            size={42}
            strokeWidth={1.2}
            aria-hidden="true"
          />

          <h3>No matching feedback.</h3>

          <p>
            Try another search or select
            a different project.
          </p>

          <button
            type="button"
            className={styles.resetButton}
            onClick={explorer.reset}
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}