"use client";

import { ArrowUpRight } from "lucide-react";

import { useCustomCursor } from
  "@/hooks/useCustomCursor";

import { cursorConfig } from
  "@/config/cursor.config";

import styles from "./custom-cursor.module.css";

export default function CustomCursor() {
  const {
    rootRef,
    dotRef,
    ringRef,
  } = useCustomCursor();

  return (
    <div
      ref={rootRef}
      className={styles.cursor}
      data-cursor-mode="default"
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className={styles.dot}
      />

      <div
        ref={ringRef}
        className={styles.ring}
      >
        <span className={styles.label}>
          {cursorConfig.projectLabel}

          <ArrowUpRight
            size={13}
            strokeWidth={1.8}
          />
        </span>
      </div>
    </div>
  );
}