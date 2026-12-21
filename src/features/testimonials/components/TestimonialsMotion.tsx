"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import {
  createReplayReveal,
} from "@/animations/scroll-replay";

import styles from "../testimonials.module.css";

export default function TestimonialsMotion({
  children,
}: {
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;

    if (!section) return;

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let cleanup: (() => void) | undefined;

    function setup() {
      cleanup?.();
      cleanup = undefined;

      if (!section || media.matches) return;

      const elements = Array.from(
        section.querySelectorAll<HTMLElement>(
          "[data-testimonials-reveal]"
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
      ref={ref}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className={styles.section}
    >
      {children}
    </section>
  );
}