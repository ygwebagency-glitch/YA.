"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  Search,
  SearchX,
  X,
} from "lucide-react";

import {
  notFoundContent,
  recoveryDestinations,
} from "@/content/not-found";

import RecoveryCard from "./RecoveryCard";

import styles from "../not-found.module.css";

export default function RecoverySearch() {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const search = query.trim().toLowerCase();

  const destinations = useMemo(() => {
    if (!search) {
      return showAll
        ? recoveryDestinations
        : recoveryDestinations.filter(
            destination => destination.featured
          );
    }

    const terms = search.split(/\s+/);

    return recoveryDestinations.filter(
      destination => {
        const content = [
          destination.title,
          destination.description,
          destination.href,
          ...destination.keywords,
        ].join(" ").toLowerCase();

        return terms.every(
          term => content.includes(term)
        );
      }
    );
  }, [search, showAll]);

  return (
    <section
      id="recovery-search"
      className={styles.recovery}
      aria-labelledby="recovery-heading"
    >
      <div className={styles.recoveryHeading}>
        <span className={styles.eyebrow}>
          QUICK DESTINATIONS
        </span>

        <h2 id="recovery-heading">
          {notFoundContent.recoveryHeading}
        </h2>

        <p>
          {notFoundContent.recoveryDescription}
        </p>
      </div>

      <div className={styles.searchField}>
        <Search
          size={20}
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <input
          type="search"
          value={query}
          aria-label="Find a portfolio page"
          placeholder="Search services, projects, articles..."
          onChange={event =>
            setQuery(event.target.value)
          }
        />

        {query && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className={styles.resultHeader}>
        <span
          role="status"
          aria-live="polite"
        >
          {destinations.length}
          {destinations.length === 1
            ? " destination"
            : " destinations"}
        </span>

        {!search && (
          <button
            type="button"
            className={styles.toggleButton}
            aria-expanded={showAll}
            onClick={() =>
              setShowAll(value => !value)
            }
          >
            {showAll
              ? "Show fewer pages"
              : "View all pages"}
          </button>
        )}
      </div>

      {destinations.length > 0 ? (
        <div className={styles.recoveryGrid}>
          {destinations.map(destination => (
            <RecoveryCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <SearchX
            size={32}
            strokeWidth={1.4}
            aria-hidden="true"
          />

          <h3>No matching pages.</h3>

          <p>
            Try a different keyword or clear
            your search.
          </p>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => setQuery("")}
          >
            Clear Search
          </button>
        </div>
      )}
    </section>
  );
}