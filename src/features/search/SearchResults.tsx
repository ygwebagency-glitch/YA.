"use client";

import {
  ArrowUpRight,
  FileText,
  Layers,
  BriefcaseBusiness,
  LayoutGrid,
  SearchX,
} from "lucide-react";

import type { SearchItem } from "@/types/search";

import styles from "./search.module.css";

const categoryIcons = {
  Page: LayoutGrid,
  Service: Layers,
  Project: BriefcaseBusiness,
  Article: FileText,
};

interface SearchResultsProps {
  results: SearchItem[];
  query: string;
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onSelect: (item: SearchItem) => void;
}

export default function SearchResults({
  results,
  query,
  activeIndex,
  onActiveChange,
  onSelect,
}: SearchResultsProps) {
  return (
    <div className={styles.results}>
      <div
        className={styles.resultsLabel}
        aria-live="polite"
      >
        {query.trim()
          ? `Search results — ${results.length}`
          : "Quick links"}
      </div>

      {results.length === 0 && (
        <div className={styles.empty}>
          <SearchX
            size={32}
            strokeWidth={1.4}
            aria-hidden="true"
          />

          <h3>No results found</h3>

          <p>Try searching with another keyword.</p>
        </div>
      )}

      <div
        id="ya-search-results"
        role="listbox"
        aria-label="Search results"
      >
        {results.map((item, index) => {
          const Icon =
            categoryIcons[item.category];

          const active = index === activeIndex;

          return (
            <div
              key={item.id}
              id={`ya-search-option-${index}`}
              role="option"
              aria-selected={active}
              className={[
                styles.result,
                active ? styles.activeResult : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onMouseEnter={() =>
                onActiveChange(index)
              }
              onMouseDown={(event) =>
                event.preventDefault()
              }
              onClick={() => onSelect(item)}
            >
              <span className={styles.resultIcon}>
                <Icon
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>

              <span className={styles.resultContent}>
                <span className={styles.resultTitle}>
                  {item.title}
                </span>

                <span
                  className={styles.resultDescription}
                >
                  {item.description}
                </span>
              </span>

              <span className={styles.category}>
                {item.category}
              </span>

              <ArrowUpRight
                size={16}
                className={styles.resultArrow}
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}