"use client";

import { useRef } from "react";

import {
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/animations/gsap.config";

import {
  createAboutAnimations,
} from "@/features/about/animations/about.animations";

export function useAboutAnimations() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;

      if (!root) {
        return;
      }

      const media = gsap.matchMedia();

      let frame = 0;

      media.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          reducedMotion:
            "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const conditions = context.conditions;

          if (conditions?.reducedMotion) {
            return;
          }

          const cleanup = createAboutAnimations(
            root,
            Boolean(conditions?.mobile)
          );

          frame = window.requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });

          return () => {
            window.cancelAnimationFrame(frame);
            cleanup?.();
          };
        }
      );

      const refreshAfterPreloader = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener(
        "ya:preloader-complete",
        refreshAfterPreloader
      );

      return () => {
        window.cancelAnimationFrame(frame);

        window.removeEventListener(
          "ya:preloader-complete",
          refreshAfterPreloader
        );

        media.revert();
      };
    },
    {
      scope: sectionRef,
    }
  );

  return sectionRef;
}


