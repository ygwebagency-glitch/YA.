"use client";

import type { ReactNode } from "react";

import {
  usePageTransition,
} from "@/hooks/usePageTransition";

import styles from "./page-transition.module.css";

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({
  children,
}: PageTransitionProps) {
  const containerRef = usePageTransition();

  return (
    <div
      ref={containerRef}
      className={styles.pageTransition}
      data-page-transition
    >
      {children}
    </div>
  );
}