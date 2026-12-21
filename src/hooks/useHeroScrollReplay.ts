"use client";

import {
  useEffect,
} from "react";

import {
  gsap,
  ScrollTrigger,
} from "@/animations/gsap.config";

export function useHeroScrollReplay() {
  useEffect(() => {
    const section =
      document.querySelector<HTMLElement>(
        "[data-hero-section]"
      );

    if (!section) {
      return;
    }

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const content =
      section.querySelector<HTMLElement>(
        "[data-hero-content-wrapper]"
      );

    const showcase =
      section.querySelector<HTMLElement>(
        "[data-hero-store-area]"
      );

    const targets = [content, showcase].filter(
      (element): element is HTMLElement =>
        element !== null
    );

    if (targets.length === 0) {
      return;
    }

    let tween: gsap.core.Tween | undefined;

    const controller = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom 10%",

      onEnterBack: () => {
        if (
          document.documentElement.hasAttribute(
            "data-preloader-active"
          )
        ) {
          return;
        }

        tween?.kill();

        tween = gsap.fromTo(
          targets,
          {
            opacity: 0.35,
            y: -18,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "opacity,transform",
            overwrite: "auto",
          }
        );
      },
    });

    return () => {
      controller.kill();
      tween?.revert();
    };
  }, []);
}
