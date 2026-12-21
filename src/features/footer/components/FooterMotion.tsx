"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { usePathname } from "next/navigation";

import {
  createReplayReveal,
} from "@/animations/scroll-replay";

import styles from "../footer.module.css";

export default function FooterMotion({
  children,
}: {
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const footer = ref.current;

    if (!footer) return;

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let cleanup: (() => void) | undefined;

    function setup() {
      cleanup?.();
      cleanup = undefined;

      if (!footer || media.matches) return;

      const elements = Array.from(
        footer.querySelectorAll<HTMLElement>(
          "[data-footer-reveal]"
        )
      );

      cleanup = createReplayReveal(
        footer,
        elements
      );
    }

    setup();

    media.addEventListener("change", setup);

    return () => {
      cleanup?.();
      media.removeEventListener("change", setup);
    };
  }, [pathname]);

  return (
    <footer
      ref={ref}
      className={styles.footer}
      data-site-footer
    >
      {children}
    </footer>
  );
}