import {
  createReplayReveal,
} from "@/animations/scroll-replay";

import {
  skillsMotionConfig,
} from "./skills-motion.config";

interface RevealSettings {
  distance: number;
  duration: number;
  stagger: number;
  ease: string;
}

export function createSkillsAnimations(
  section: HTMLElement
): () => void {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return () => {};
  }

  const mobile = window.matchMedia(
    "(max-width: 767px)"
  ).matches;

  const distanceMultiplier = mobile
    ? skillsMotionConfig.mobile.distanceMultiplier
    : 1;

  const durationMultiplier = mobile
    ? skillsMotionConfig.mobile.durationMultiplier
    : 1;

  const cleanups: Array<() => void> = [];

  const registered = new Set<HTMLElement>();

  function register(
    trigger: HTMLElement,
    elements: HTMLElement[],
    settings: RevealSettings
  ) {
    const targets = elements.filter(
      (element) => !registered.has(element)
    );

    if (targets.length === 0) return;

    targets.forEach(
      (element) => registered.add(element)
    );

    const cleanup = createReplayReveal(
      trigger,
      targets,
      {
        distance:
          settings.distance * distanceMultiplier,

        duration:
          settings.duration * durationMultiplier,

        stagger: settings.stagger,

        ease: settings.ease,
      }
    );

    cleanups.push(cleanup);
  }

  // Heading lines

  const heading = section.querySelector<HTMLElement>(
    "#skills-heading"
  );

  if (heading) {
    const lines = Array.from(
      heading.querySelectorAll<HTMLElement>(
        "[data-skills-heading-line]"
      )
    );

    register(
      heading,
      lines,
      skillsMotionConfig.heading
    );
  }

  // Standard content groups.
  // Exclude filters to prevent nested transforms.

  const contentGroups = Array.from(
    section.querySelectorAll<HTMLElement>(
      "[data-skills-reveal]"
    )
  ).filter(
    (element) =>
      !element.matches("[data-skills-filters]") &&
      !element.parentElement?.closest(
        "[data-skills-reveal]"
      )
  );

  for (const element of contentGroups) {
    register(
      element,
      [element],
      skillsMotionConfig.content
    );
  }

  // Category filter buttons

  const filters = section.querySelector<HTMLElement>(
    "[data-skills-filters]"
  );

  if (filters) {
    const buttons = Array.from(
      filters.querySelectorAll<HTMLElement>(
        "[data-skills-filter-button]"
      )
    );

    register(
      filters,
      buttons,
      skillsMotionConfig.filters
    );
  }

  // Animate row wrappers only.
  // Do not transform moving tracks or flip-card faces.

  const marqueeRows = Array.from(
    section.querySelectorAll<HTMLElement>(
      "[data-skills-marquee-row]"
    )
  );

  for (const row of marqueeRows) {
    register(
      row,
      [row],
      skillsMotionConfig.marquee
    );
  }

  return () => {
    for (const cleanup of cleanups.reverse()) {
      cleanup();
    }

    registered.clear();
  };
}
