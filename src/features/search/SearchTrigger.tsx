"use client";

import { Search } from "lucide-react";

import { useSearch } from "./SearchProvider";

import styles from "./search.module.css";

export default function SearchTrigger() {
  const { openSearch } = useSearch();

  return (
    <button
      type="button"
      className={styles.trigger}
      onClick={openSearch}
      aria-label="Search portfolio"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
      title="Search portfolio"
    >
      <Search
        size={19}
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </button>
  );
}