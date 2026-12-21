"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import {
  createReplayReveal,
} from "@/animations/scroll-replay";

import styles from "../compact-process.module.css";

export default function ProcessMotion({
  children,
}: {
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let cleanup: (() => void) | undefined;

    function setup() {
      cleanup?.();
      cleanup = undefined;

      if (!section || media.matches) {
        return;
      }

      const elements = Array.from(
        section.querySelectorAll<HTMLElement>(
          "[data-process-reveal]"
        )
      );

      cleanup = createReplayReveal(
        section,
        elements
      );
    }

    setup();

    media.addEventListener("change", setup);

    return () => {
      cleanup?.();
      media.removeEventListener("change", setup);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      data-process-section
      className={styles.section}
    >
      {children}
    </section>
  );
}