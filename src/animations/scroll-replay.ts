"use client";

import {
  gsap,
  ScrollTrigger,
} from "./gsap.config";

export interface ReplayRevealOptions {
  distance?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
}

export function createReplayReveal(
  trigger: HTMLElement,
  elements: HTMLElement[],
  options: ReplayRevealOptions = {}
): () => void {
  if (
    elements.length === 0 ||
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return () => {};
  }

  const mobile = window.matchMedia(
    "(max-width: 767px)"
  ).matches;

  const distance =
    options.distance ?? (mobile ? 12 : 24);

  const duration =
    options.duration ?? (mobile ? 0.55 : 0.85);

  let inside = false;

  const tween = gsap.fromTo(
    elements,
    {
      y: distance,
      opacity: 0.35,
    },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger: options.stagger ?? 0.08,
      ease: options.ease ?? "power3.out",
      paused: true,
      immediateRender: false,
      overwrite: "auto",
    }
  );

  const showImmediately = () => {
    tween.progress(1).pause();
  };

  const replay = () => {
    if (inside) {
      return;
    }

    inside = true;

    if (
      trigger.contains(document.activeElement) ||
      document.documentElement.hasAttribute(
        "data-preloader-active"
      )
    ) {
      showImmediately();
      return;
    }

    tween.restart();
  };

  const reset = () => {
    inside = false;
    showImmediately();
  };

  const rect = trigger.getBoundingClientRect();

  if (
    rect.bottom > 0 &&
    rect.top < window.innerHeight
  ) {
    inside = true;
    showImmediately();
  }

  const controller = ScrollTrigger.create({
    trigger,
    start: "top bottom",
    end: "bottom top",
    once: false,
    invalidateOnRefresh: true,

    onEnter: replay,
    onEnterBack: replay,
    onLeave: reset,
    onLeaveBack: reset,
  });

  trigger.addEventListener(
    "focusin",
    showImmediately
  );

  return () => {
    trigger.removeEventListener(
      "focusin",
      showImmediately
    );

    controller.kill();
    tween.revert();
  };
}
