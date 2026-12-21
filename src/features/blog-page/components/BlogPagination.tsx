"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import styles from "../blog-page.module.css";

export default function BlogPagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (value: number) => void;
}) {
  if (pageCount <= 1) return null;

  return (
    <nav
      className={styles.pagination}
      aria-label="Article pagination"
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft size={20} />
      </button>

      <span aria-live="polite">
        Page {page} of {pageCount}
      </span>

      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        <ChevronRight size={20} />
      </button>
    </nav>
  );
}