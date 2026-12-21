"use client";

import {
  Search,
  X,
  LayoutGrid,
  List,
} from "lucide-react";

import type {
  PortfolioCategory,
  PortfolioSort,
  PortfolioView,
} from "../portfolio.types";

import styles from "../portfolio-page.module.css";

const categories: {
  id: PortfolioCategory;
  label: string;
}[] = [
  { id: "all", label: "All Projects" },
  { id: "shopify", label: "Shopify" },
  { id: "ebay", label: "eBay" },
];

interface PortfolioToolbarProps {
  query: string;
  category: PortfolioCategory;
  sort: PortfolioSort;
  view: PortfolioView;

  counts: Record<PortfolioCategory, number>;

  onQueryChange: (value: string) => void;

  onCategoryChange:
    (value: PortfolioCategory) => void;

  onSortChange:
    (value: PortfolioSort) => void;

  onViewChange:
    (value: PortfolioView) => void;
}

export default function PortfolioToolbar({
  query,
  category,
  sort,
  view,
  counts,
  onQueryChange,
  onCategoryChange,
  onSortChange,
  onViewChange,
}: PortfolioToolbarProps) {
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
            aria-label="Search portfolio projects"
            placeholder="Search projects or technologies..."
            value={query}
            onChange={event =>
              onQueryChange(event.target.value)
            }
          />

          {query && (
            <button
              type="button"
              aria-label="Clear project search"
              className={styles.clearButton}
              onClick={() => onQueryChange("")}
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className={styles.sortField}>
          <label htmlFor="portfolio-sort">
            Sort by
          </label>

          <select
            id="portfolio-sort"
            value={sort}
            onChange={event =>
              onSortChange(
                event.target.value as PortfolioSort
              )
            }
          >
            <option value="featured">
              Featured first
            </option>

            <option value="project-order">
              Project order
            </option>

            <option value="alphabetical">
              Name A-Z
            </option>
          </select>
        </div>
      </div>

      <div className={styles.filterRow}>
        <div
          className={styles.filters}
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map(item => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              data-active={category === item.id}
              className={styles.filterButton}
              onClick={() =>
                onCategoryChange(item.id)
              }
            >
              {item.label}

              <span>{counts[item.id]}</span>
            </button>
          ))}
        </div>

        <div
          className={styles.viewSwitch}
          role="group"
          aria-label="Portfolio layout"
        >
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            data-active={view === "grid"}
            onClick={() => onViewChange("grid")}
          >
            <LayoutGrid
              size={19}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            aria-label="List view"
            aria-pressed={view === "list"}
            data-active={view === "list"}
            onClick={() => onViewChange("list")}
          >
            <List
              size={21}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
