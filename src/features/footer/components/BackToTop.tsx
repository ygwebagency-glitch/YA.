"use client";

import { ArrowUp } from "lucide-react";

import styles from "../footer.module.css";

export default function BackToTop() {
  function scrollToTop() {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduced ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={styles.backToTop}
      aria-label="Back to top of page"
      title="Back to top"
    >
      <ArrowUp
        size={22}
        aria-hidden="true"
      />
    </button>
  );
}