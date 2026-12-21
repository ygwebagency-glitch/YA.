"use client";

import {
  useEffect,
  useRef,
} from "react";

import type { ReactNode } from "react";

import {
  createReplayReveal,
} from "@/animations/scroll-replay";

interface PageRevealProps {
  children: ReactNode;
  className?: string;
}

export default function PageReveal({
  children,
  className,
}: PageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;

    if (!root) return;

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let cleanup: (() => void) | undefined;

    function setup() {
      cleanup?.();
      cleanup = undefined;

      if (!root || media.matches) return;

      const elements = Array.from(
        root.querySelectorAll<HTMLElement>(
          "[data-internal-reveal]"
        )
      ).filter(element =>
        !element.parentElement?.closest(
          "[data-internal-reveal]"
        )
      );

      cleanup = createReplayReveal(
        root,
        elements.length ? elements : [root]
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
    <div
      ref={ref}
      className={className}
    >
      {children}
    </div>
  );
}