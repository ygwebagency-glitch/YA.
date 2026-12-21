"use client";

import { useRef } from "react";

import {
  gsap,
  useGSAP,
} from "@/animations/gsap.config";

import {
  createHeroEntrance,
} from "@/features/hero/hero-entrance.animations";

import {
  heroEntranceConfig,
} from "@/features/hero/hero-entrance.config";

export default function useHeroEntrance() {
  const rootRef =
    useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;

      if (!root) return;

      const html = document.documentElement;

      const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

      let timeline: gsap.core.Timeline | null =
        null;

      let started = false;
      let disposed = false;
      let frame = 0;
      let fallbackTimer = 0;

      function prepare() {
        if (
          disposed ||
          started ||
          motionQuery.matches
        ) {
          return;
        }

        gsap.set(root, {
          opacity: 0,
        });
      }

      function startEntrance() {
        if (disposed || started) return;

        started = true;

        window.clearTimeout(fallbackTimer);

        if (motionQuery.matches) {
          gsap.set(root, {
            clearProps: "opacity",
          });

          return;
        }

        timeline = createHeroEntrance(root!);

        timeline.progress(0);

        gsap.set(root, {
          clearProps: "opacity",
        });

        timeline.play(0);
      }

      function checkPreloader() {
        if (
          html.hasAttribute(
            "data-preloader-active"
          )
        ) {
          prepare();
        } else {
          startEntrance();
        }
      }

      function handleMotionChange() {
        if (!motionQuery.matches) return;

        if (timeline) {
          timeline.progress(1);
          timeline.kill();
        }

        started = true;

        gsap.set(root, {
          clearProps: "opacity",
        });

        window.clearTimeout(fallbackTimer);
      }

      function handlePreloaderComplete() {
        window.cancelAnimationFrame(frame);

        frame = window.requestAnimationFrame(
          checkPreloader
        );
      }

      window.addEventListener(
        "ya:preloader-start",
        prepare
      );

      window.addEventListener(
        "ya:preloader-complete",
        handlePreloaderComplete
      );

      motionQuery.addEventListener(
        "change",
        handleMotionChange
      );

      prepare();

      frame = window.requestAnimationFrame(
        checkPreloader
      );

      fallbackTimer = window.setTimeout(
        startEntrance,
        heroEntranceConfig.fallbackDelay
      );

      return () => {
        disposed = true;

        window.cancelAnimationFrame(frame);

        window.clearTimeout(fallbackTimer);

        window.removeEventListener(
          "ya:preloader-start",
          prepare
        );

        window.removeEventListener(
          "ya:preloader-complete",
          handlePreloaderComplete
        );

        motionQuery.removeEventListener(
          "change",
          handleMotionChange
        );

        if (timeline) {
          timeline.revert();
          timeline.kill();
        }

        gsap.set(root, {
          clearProps: "opacity",
        });
      };
    },
    {
      scope: rootRef,
    }
  );

  return rootRef;
}
