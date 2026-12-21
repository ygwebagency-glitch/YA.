import gsap from "gsap";
import { spotlightConfig } from "./spotlight.config";

interface SpotlightAnimationOptions {
  root: HTMLElement;
  reducedMotion: boolean;
  onComplete: () => void;
}

export function createSpotlightAnimation({
  root,
  reducedMotion,
  onComplete,
}: SpotlightAnimationOptions) {
  const { timing, counter } = spotlightConfig;

  const logo = root.querySelector<HTMLElement>(
    "[data-spotlight-logo]"
  );

  const highlight = root.querySelector<HTMLElement>(
    "[data-spotlight-highlight]"
  );

  const counterElement = root.querySelector<HTMLElement>(
    "[data-spotlight-counter]"
  );

  const counterWrapper = root.querySelector<HTMLElement>(
    "[data-spotlight-counter-wrapper]"
  );

  const footer = root.querySelector<HTMLElement>(
    "[data-spotlight-footer]"
  );

  const progress = {
    value: counter.start as number,
  };

  const timeline = gsap.timeline({
    paused: true,
    onComplete,
  });

  if (reducedMotion) {
    timeline.to(root, {
      autoAlpha: 0,
      duration: timing.reducedMotion,
    });

    return timeline;
  }

  gsap.set(logo, {
    opacity: 0,
    y: 8,
  });

  gsap.set([counterWrapper, footer], {
    opacity: 0,
  });

  gsap.set(highlight, {
    "--spotlight-position": "-100%",
  });

  // Logo entrance
  timeline.to(
    logo,
    {
      opacity: 1,
      y: 0,
      duration: timing.entrance,
      ease: "power3.out",
    },
    0
  );

  // Supporting interface
  timeline.to(
    [counterWrapper, footer],
    {
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
    },
    0.1
  );

  // Spotlight sweep
  timeline.to(
    highlight,
    {
      "--spotlight-position": "200%",
      duration: timing.spotlightDuration,
      ease: "power1.inOut",
    },
    timing.spotlightStart
  );

  // Loading counter
  timeline.to(
    progress,
    {
      value: counter.end,
      duration: timing.loading,
      ease: "none",

      onUpdate: () => {
        if (counterElement) {
          counterElement.textContent = String(
            Math.floor(progress.value)
          );
        }
      },

      onComplete: () => {
        if (counterElement) {
          counterElement.textContent = String(
            counter.end
          );
        }
      },
    },
    0
  );

  // Clean exit
  timeline.to(
    [logo, counterWrapper, footer],
    {
      opacity: 0,
      y: -8,
      duration: 0.25,
      ease: "power2.in",
    },
    timing.exitStart
  );

  // Reveal the website
  timeline.to(
    root,
    {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: timing.exitDuration,
      ease: "power3.inOut",
    },
    timing.exitStart
  );

  return timeline;
}