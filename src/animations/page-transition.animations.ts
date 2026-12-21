"use client";

import { gsap } from "@/animations/gsap.config";

import {
  pageTransitionConfig,
} from "@/config/page-transition.config";

interface PageEntranceOptions {
  element: HTMLElement;
  reducedMotion: boolean;
}

export function createPageEntrance({
  element,
  reducedMotion,
}: PageEntranceOptions) {
  const config =
    pageTransitionConfig.entrance;

  const timeline = gsap.timeline({
    paused: true,
  });

  if (reducedMotion) {
    timeline.set(element, {
      clearProps: "opacity,transform",
    });

    return timeline;
  }

  timeline.fromTo(
    element,
    {
      opacity: config.opacity,
      y: config.distance,
    },
    {
      opacity: 1,
      y: 0,
      duration: config.duration,
      ease: config.ease,
      overwrite: "auto",
      clearProps: "opacity,transform",
    }
  );

  return timeline;
}