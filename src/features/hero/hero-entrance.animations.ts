"use client";

import { gsap } from "@/animations/gsap.config";

import {
  heroEntranceConfig as config,
} from "./hero-entrance.config";

export function createHeroEntrance(
  root: HTMLElement
) {
  const timeline = gsap.timeline({
    paused: true,
    defaults: {
      ease: config.ease,
    },
  });

  const headline =
    root.querySelector<HTMLElement>(
      "#hero-heading"
    );

  const actions =
    root.querySelector<HTMLElement>(
      "[data-hero-actions]"
    );

  const content =
    root.querySelector<HTMLElement>(
      "[data-hero-content-wrapper]"
    );

  const availability =
    content?.querySelector<HTMLElement>(
      "[data-hero-availability]"
    );

  const description =
    content?.querySelector<HTMLElement>(
      "p"
    );

  const badges =
    root.querySelectorAll<HTMLElement>(
      "[data-hero-badge]"
    );

  const storefronts =
    root.querySelector<HTMLElement>(
      "[data-hero-store-area]"
    );

  const statistics =
    root.querySelector<HTMLElement>(
      "[data-hero-stats]"
    );

  const scrollIndicator =
    root.querySelector<HTMLElement>(
      "[data-hero-scroll]"
    );

  function reveal(
    element: HTMLElement | null | undefined,
    settings: {
      start: number;
      duration: number;
      distance: number;
    }
  ) {
    if (!element) return;

    timeline.fromTo(
      element,
      {
        opacity: 0,
        y: settings.distance,
      },
      {
        opacity: 1,
        y: 0,
        duration: settings.duration,
        clearProps: "opacity,transform",
      },
      settings.start
    );
  }

  reveal(
    availability,
    config.availability
  );

  reveal(
    headline,
    config.headline
  );

  reveal(
    description,
    config.description
  );

  reveal(
    actions,
    config.actions
  );

  if (badges.length) {
    timeline.fromTo(
      badges,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: config.badges.duration,
        stagger: config.badges.stagger,
        clearProps: "opacity",
      },
      config.badges.start
    );
  }

  reveal(
    storefronts,
    config.storefronts
  );

  reveal(
    statistics,
    config.statistics
  );

  reveal(
    scrollIndicator,
    config.scrollIndicator
  );

  return timeline;
}

