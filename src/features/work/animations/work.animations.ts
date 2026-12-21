"use client";

import {
  createReplayReveal,
  type ReplayRevealOptions,
} from "@/animations/scroll-replay";

import {
  workMotionConfig,
} from "./work-motion.config";

export function createWorkAnimations(
  section: HTMLElement
): () => void {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return () => {};
  }

  const cleanups: Array<() => void> = [];

  const registered = new Set<HTMLElement>();

  const mobile = window.matchMedia(
    "(max-width: 767px)"
  ).matches;

  const register = (
    trigger: HTMLElement,
    elements: HTMLElement[],
    options: ReplayRevealOptions
  ) => {
    const targets = elements.filter(
      (element) => !registered.has(element)
    );

    if (targets.length === 0) {
      return;
    }

    targets.forEach(
      (element) => registered.add(element)
    );

    cleanups.push(
      createReplayReveal(
        trigger,
        targets,
        {
          ...options,

          distance:
            (options.distance ?? 20) *
            (mobile ? 0.6 : 1),

          duration:
            (options.duration ?? 0.75) *
            (mobile ? 0.75 : 1),
        }
      )
    );
  };

  const heading =
    section.querySelector<HTMLElement>(
      "#work-heading"
    );

  if (heading) {
    register(
      heading,
      Array.from(
        heading.querySelectorAll<HTMLElement>(
          "[data-work-heading-line]"
        )
      ),
      workMotionConfig.heading
    );
  }

  const content = Array.from(
    section.querySelectorAll<HTMLElement>(
      "[data-work-reveal]"
    )
  );

  content
    .filter(
      (element) =>
        !content.some(
          (parent) =>
            parent !== element &&
            parent.contains(element)
        )
    )
    .forEach((element) => {
      register(
        element,
        [element],
        workMotionConfig.content
      );
    });

  section
    .querySelectorAll<HTMLElement>(
      "[data-work-project-media]"
    )
    .forEach((element) => {
      register(
        element,
        [element],
        workMotionConfig.media
      );
    });

  section
    .querySelectorAll<HTMLElement>(
      "[data-project-row]"
    )
    .forEach((element) => {
      register(
        element,
        [element],
        workMotionConfig.projectRow
      );
    });

  return () => {
    cleanups.reverse().forEach(
      (cleanup) => cleanup()
    );
  };
}
