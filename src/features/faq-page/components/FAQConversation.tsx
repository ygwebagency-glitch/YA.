"use client";

import {
  MessageSquareText,
  Search,
  SearchX,
  X,
} from "lucide-react";

import type {
  FAQItem,
} from "@/types/faq";

import FAQMessage from "./FAQMessage";

import styles from "../faq-page.module.css";

export default function FAQConversation({
  items,
  query,
  activeId,
  onQueryChange,
  onToggle,
  onReset,
}: {
  items: readonly FAQItem[];
  query: string;
  activeId: string | null;

  onQueryChange:
    (value: string) => void;

  onToggle:
    (id: string) => void;

  onReset: () => void;
}) {
  return (
    <div className={styles.conversation}>
      <header className={styles.chatHeader}>
        <span
          className={styles.headerIcon}
          aria-hidden="true"
        >
          <MessageSquareText
            size={25}
            strokeWidth={1.4}
          />
        </span>

        <div>
          <h3>Project questions</h3>

          <p>Prepared answers / FAQ</p>
        </div>

        <span className={styles.staticLabel}>
          KNOWLEDGE BASE
        </span>
      </header>

      <div className={styles.searchArea}>
        <div className={styles.searchField}>
          <Search
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <input
            type="search"
            aria-label="Search frequently asked questions"
            placeholder="Search your questions..."
            value={query}
            onChange={event =>
              onQueryChange(event.target.value)
            }
          />

          {query && (
            <button
              type="button"
              aria-label="Clear search"
              className={styles.clearButton}
              onClick={() => onQueryChange("")}
            >
              <X size={18} />
            </button>
          )}
        </div>

        <p
          className={styles.resultCount}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {items.length}
          {items.length === 1
            ? " question"
            : " questions"}
        </p>
      </div>

      <div className={styles.chatBody}>
        {items.length ? (
          items.map(item => (
            <FAQMessage
              key={item.id}
              item={item}
              open={activeId === item.id}
              onToggle={() => onToggle(item.id)}
            />
          ))
        ) : (
          <div className={styles.emptyState}>
            <SearchX
              size={42}
              strokeWidth={1.3}
              aria-hidden="true"
            />

            <h3>No matching questions.</h3>

            <p>
              Try a different keyword
              or browse all questions.
            </p>

            <button
              type="button"
              className={styles.resetButton}
              onClick={onReset}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <footer className={styles.chatFooter}>
        <span>
          Select any question to view its answer.
        </span>

        <span>
          YA. / FAQ
        </span>
      </footer>
    </div>
  );
}