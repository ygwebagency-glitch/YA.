"use client";

import {
  gsap,
  ScrollTrigger,
} from "@/animations/gsap.config";

import {
  createReplayReveal,
} from "@/animations/scroll-replay";

interface ServicesAnimationOptions {
  desktop: boolean;
  reducedMotion: boolean;
}

export function createServicesAnimations(
  section: HTMLElement,
  options: ServicesAnimationOptions
) {
  if (options.reducedMotion) {
    return;
  }

  const cleanups: Array<() => void> = [];

  const headingLines = Array.from(
    section.querySelectorAll<HTMLElement>(
      "[data-services-heading-line]"
    )
  );

  const heading =
    section.querySelector<HTMLElement>(
      "[data-services-heading]"
    );

  if (heading && headingLines.length > 0) {
    const cleanup = createReplayReveal(
      heading,
      headingLines,
      {
        distance: 24,
        duration: 0.85,
        stagger: 0.1,
      }
    );

    if (cleanup) {
      cleanups.push(cleanup);
    }
  }

  const revealElements = Array.from(
    section.querySelectorAll<HTMLElement>(
      "[data-services-reveal]"
    )
  );

  revealElements.forEach((element) => {
    const cleanup = createReplayReveal(
      element,
      [element],
      {
        distance: 16,
        duration: 0.65,
      }
    );

    if (cleanup) {
      cleanups.push(cleanup);
    }
  });

  const items = Array.from(
    section.querySelectorAll<HTMLElement>(
      "[data-service-stack-item]"
    )
  );

  if (options.desktop) {
    items.forEach((item, index) => {
      const layer =
        item.querySelector<HTMLElement>(
          "[data-service-card-layer]"
        );

      const nextItem = items[index + 1];

      if (!layer || !nextItem) {
        return;
      }

      gsap.fromTo(
        layer,
        {
          scale: 1,
          filter: "brightness(1)",
        },
        {
          scale: 0.96,
          filter: "brightness(0.76)",
          ease: "none",
          scrollTrigger: {
            trigger: nextItem,
            start: "top 90%",
            end: "top 120px",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    });
  }

  ScrollTrigger.refresh();

  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}
