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
  createSkillsAnimations,
} from "../animations/skills.animations";

import {
  skillsMotionConfig,
} from "../animations/skills-motion.config";

export function useSkillsAnimations(
  sectionRef: RefObject<HTMLElement | null>,
  animationKey: string
) {
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const media = gsap.matchMedia();

    let frame = 0;

    function scheduleRefresh() {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    media.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
        reduced:
          "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        if (context.conditions?.reduced) {
          return;
        }

        const cleanup =
          createSkillsAnimations(section);

        scheduleRefresh();

        return cleanup;
      }
    );

    const observer = new ResizeObserver(
      scheduleRefresh
    );

    observer.observe(section);

    window.addEventListener(
      "ya:preloader-complete",
      scheduleRefresh
    );

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "ya:preloader-complete",
        scheduleRefresh
      );

      media.revert();

      cancelAnimationFrame(frame);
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

    if (
      document.documentElement.hasAttribute(
        "data-preloader-active"
      )
    ) {
      return;
    }

    const results =
      section.querySelector<HTMLElement>(
        "[data-skills-results]"
      );

    if (!results) return;

    const bounds = results.getBoundingClientRect();

    if (
      bounds.bottom <= 0 ||
      bounds.top >= window.innerHeight
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        results,
        {
          opacity: 0.8,
          y: skillsMotionConfig.results.distance,
        },
        {
          opacity: 1,
          y: 0,
          duration:
            skillsMotionConfig.results.duration,
          ease: skillsMotionConfig.results.ease,
          overwrite: "auto",
          clearProps: "opacity,transform",
        }
      );
    }, section);

    return () => context.revert();
  }, [sectionRef, animationKey]);
}
