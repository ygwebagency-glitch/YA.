"use client";

import {
  Search,
  X,
} from "lucide-react";

import type {
  BlogFilter,
  BlogSort,
} from "@/types/blog";

import {
  blogCategories,
} from "@/content/blog";

import styles from "../blog-page.module.css";

export default function BlogToolbar({
  query,
  category,
  sort,
  categories,
  onSearch,
  onCategory,
  onSort,
}: {
  query: string;
  category: BlogFilter;
  sort: BlogSort;

  categories: readonly {
    id: BlogFilter;
    count: number;
  }[];

  onSearch: (value: string) => void;
  onCategory: (value: BlogFilter) => void;
  onSort: (value: BlogSort) => void;
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchRow}>
        <div className={styles.searchField}>
          <Search
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <input
            type="search"
            value={query}
            aria-label="Search blog articles"
            placeholder="Search articles and insights..."
            onChange={event =>
              onSearch(event.target.value)
            }
          />

          {query && (
            <button
              type="button"
              className={styles.clearButton}
              aria-label="Clear search"
              onClick={() => onSearch("")}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <select
          className={styles.sort}
          aria-label="Sort articles"
          value={sort}
          onChange={event =>
            onSort(event.target.value as BlogSort)
          }
        >
          <option value="newest">
            Newest first
          </option>

          <option value="oldest">
            Oldest first
          </option>
        </select>
      </div>

      <div
        className={styles.filters}
        role="group"
        aria-label="Article categories"
      >
        {categories.map(item => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category === item.id}
            className={styles.filter}
            onClick={() => onCategory(item.id)}
          >
            {item.id === "all"
              ? "All Articles"
              : blogCategories[item.id]}

            <small>{item.count}</small>
          </button>
        ))}
      </div>
    </div>
  );
}