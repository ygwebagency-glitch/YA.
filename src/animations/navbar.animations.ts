"use client";

import { gsap } from "@/animations/gsap.config";

interface NavbarEntranceOptions {
  element: HTMLElement;
  reducedMotion: boolean;
}

export function prepareNavbarEntrance(
  element: HTMLElement
) {
  gsap.set(element, {
    autoAlpha: 0,
    y: -20,
    scale: 0.97,
    transformOrigin: "50% 50%",
  });
}

export function createNavbarEntrance({
  element,
  reducedMotion,
}: NavbarEntranceOptions) {
  const timeline = gsap.timeline({
    paused: true,
  });

  if (reducedMotion) {
    timeline.set(element, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      clearProps:
        "opacity,visibility,transform,transformOrigin",
    });

    return timeline;
  }

  timeline.to(element, {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    duration: 0.85,
    ease: "power3.out",
    overwrite: "auto",
    clearProps:
      "opacity,visibility,transform,transformOrigin",
  });

  return timeline;
}