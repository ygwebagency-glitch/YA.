"use client";

import {
  useEffect,
  useState,
} from "react";

import styles from "./hero-stats.module.css";

export default function HeroScrollIndicator() {
  const [available, setAvailable] =
    useState(false);

  useEffect(() => {
    const checkTarget = () => {
      setAvailable(
        Boolean(document.getElementById("about"))
      );
    };

    checkTarget();

    const observer = new MutationObserver(
      checkTarget
    );

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  const content = (
    <>
      <span
        className={styles.mouse}
        aria-hidden="true"
      >
        <span className={styles.mouseWheel} />
      </span>

      <span className={styles.scrollLabel}>
        Scroll to explore
      </span>
    </>
  );

  return (
    <div
      className={styles.scrollContainer}
      data-hero-scroll
    >
      {available ? (
        <a
          href="#about"
          className={styles.scrollIndicator}
          aria-label="Scroll to About section"
        >
          {content}
        </a>
      ) : (
        <div
          className={styles.scrollIndicator}
          aria-hidden="true"
        >
          {content}
        </div>
      )}
    </div>
  );
}
