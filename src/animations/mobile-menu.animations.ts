"use client";

import { gsap } from "@/animations/gsap.config";

interface MobileMenuAnimationOptions {
  root: HTMLElement;
  reducedMotion: boolean;
}

export function createMobileMenuAnimation({
  root,
  reducedMotion,
}: MobileMenuAnimationOptions) {
  const panel =
    root.querySelector<HTMLElement>(
      "[data-mobile-menu-panel]"
    );

  const header =
    root.querySelector<HTMLElement>(
      "[data-mobile-menu-header]"
    );

  const items =
    root.querySelectorAll<HTMLElement>(
      "[data-mobile-menu-item]"
    );

  const footer =
    root.querySelector<HTMLElement>(
      "[data-mobile-menu-footer]"
    );

  const timeline = gsap.timeline({
    paused: true,
  });

  if (!panel) {
    return timeline;
  }

  if (reducedMotion) {
    timeline.fromTo(
      panel,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.01,
      }
    );

    return timeline;
  }

  timeline.fromTo(
    panel,
    {
      opacity: 0,
      y: -12,
      scale: 0.98,
      clipPath:
        "inset(0% 0% 88% 0% round 28px)",
      transformOrigin: "top center",
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      clipPath:
        "inset(0% 0% 0% 0% round 28px)",
      duration: 0.6,
      ease: "power3.inOut",
    },
    0
  );

  if (header) {
    timeline.fromTo(
      header,
      {
        opacity: 0,
        y: -6,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      },
      0.08
    );
  }

  if (items.length) {
    timeline.fromTo(
      items,
      {
        opacity: 0,
        y: 16,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.045,
        ease: "power3.out",
      },
      0.18
    );
  }

  if (footer) {
    timeline.fromTo(
      footer,
      {
        opacity: 0,
        y: 12,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power3.out",
      },
      0.45
    );
  }

  return timeline;
}