"use client";

import type { RefObject } from "react";

import {
  gsap,
  ScrollTrigger,
  useGSAP,
} from "@/animations/gsap.config";

import {
  createServicesAnimations,
} from "../animations/services.animations";

export function useServicesAnimations(
  sectionRef: RefObject<HTMLElement | null>
) {
  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const media = gsap.matchMedia();

      media.add(
        {
          desktop:
            "(min-width: 1024px) and (min-height: 600px)",
          mobile:
            "(max-width: 1023px), (max-height: 599px)",
          reducedMotion:
            "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          return createServicesAnimations(section, {
            desktop: Boolean(
              context.conditions?.desktop
            ),
            reducedMotion: Boolean(
              context.conditions?.reducedMotion
            ),
          });
        }
      );

      let frame = 0;

      const refresh = () => {
        if (frame) {
          window.cancelAnimationFrame(frame);
        }

        frame = window.requestAnimationFrame(() => {
          frame = 0;
          ScrollTrigger.refresh();
        });
      };

      window.addEventListener(
        "ya:preloader-complete",
        refresh
      );

      refresh();

      return () => {
        window.removeEventListener(
          "ya:preloader-complete",
          refresh
        );

        if (frame) {
          window.cancelAnimationFrame(frame);
        }

        media.revert();
      };
    },
    { scope: sectionRef }
  );
}

