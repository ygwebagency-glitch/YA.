"use client";

import {
  useEffect,
  type RefObject,
} from "react";

import {
  gsap,
  ScrollTrigger,
} from "@/animations/gsap.config";

import {
  createWorkAnimations,
} from "../animations/work.animations";

import {
  workMotionConfig,
} from "../animations/work-motion.config";

export function useWorkAnimations(
  sectionRef: RefObject<HTMLElement | null>,
  animationKey: string
) {
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    let refreshFrame = 0;

    const media = gsap.matchMedia();

    const refresh = () => {
      cancelAnimationFrame(refreshFrame);

      refreshFrame = requestAnimationFrame(
        () => ScrollTrigger.refresh()
      );
    };

    media.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
        reducedMotion:
          "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        if (context.conditions?.reducedMotion) {
          refresh();
          return;
        }

        const cleanup =
          createWorkAnimations(section);

        refresh();

        return cleanup;
      }
    );

    const observer = new ResizeObserver(
      refresh
    );

    observer.observe(section);

    window.addEventListener(
      "ya:preloader-complete",
      refresh
    );

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "ya:preloader-complete",
        refresh
      );

      media.revert();

      cancelAnimationFrame(refreshFrame);
    };
  }, [sectionRef, animationKey]);

  useEffect(() => {
    const section = sectionRef.current;

    if (
      !section ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const results =
      section.querySelector<HTMLElement>(
        "[data-work-results]"
      );

    if (!results) {
      return;
    }

    const rect = results.getBoundingClientRect();

    if (
      rect.bottom <= 0 ||
      rect.top >= window.innerHeight
    ) {
      return;
    }

    const config =
      workMotionConfig.filterTransition;

    const context = gsap.context(() => {
      gsap.fromTo(
        results,
        {
          opacity: 0.75,
          y: config.distance,
        },
        {
          opacity: 1,
          y: 0,
          duration: config.duration,
          ease: config.ease,
          clearProps: "opacity,transform",
        }
      );
    }, section);

    return () => context.revert();
  }, [sectionRef, animationKey]);
}
