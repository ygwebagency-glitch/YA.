"use client";

import {
  createReplayReveal,
} from "@/animations/scroll-replay";

export function createAboutAnimations(
  section: HTMLElement,
  ...options: unknown[]
) {
  void options;

  const cleanups: Array<() => void> = [];

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const heading =
    section.querySelector<HTMLElement>(
      "#about-heading"
    );

  if (heading) {
    const cleanup = createReplayReveal(
      heading,
      [heading],
      {
        distance: 24,
        duration: 0.85,
      }
    );

    if (cleanup) {
      cleanups.push(cleanup);
    }
  }

  const candidates = Array.from(
    section.querySelectorAll<HTMLElement>(
      "[data-about-card], [data-about-reveal]"
    )
  );

  const cards = candidates.filter(
    (element) =>
      !candidates.some(
        (parent) =>
          parent !== element &&
          parent.contains(element)
      )
  );

  cards.forEach((card) => {
    const cleanup = createReplayReveal(
      card,
      [card],
      {
        distance: 24,
        duration: 0.75,
      }
    );

    if (cleanup) {
      cleanups.push(cleanup);
    }
  });

  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}
