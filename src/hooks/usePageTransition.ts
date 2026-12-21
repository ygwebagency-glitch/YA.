"use client";

import {
  useEffect,
  useRef,
} from "react";

import { usePathname } from "next/navigation";

import {
  gsap,
  ScrollTrigger,
} from "@/animations/gsap.config";

import {
  createPageEntrance,
} from "@/animations/page-transition.animations";

import {
  pageTransitionConfig,
} from "@/config/page-transition.config";

export function usePageTransition() {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const pathname = usePathname();

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const isExcluded =
      pageTransitionConfig.excludedRoutes.some(
        (route) =>
          pathname === route ||
          pathname.startsWith(`${route}/`)
      );

    if (isExcluded) return;

    let disposed = false;
    let started = false;
    let frame = 0;
    let refreshFrame = 0;
    let fallbackTimer = 0;

    let timeline:
      gsap.core.Timeline | null = null;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function refreshAnimations() {
      if (disposed) return;

      cancelAnimationFrame(refreshFrame);

      refreshFrame =
        requestAnimationFrame(() => {
          if (!disposed) {
            ScrollTrigger.refresh();
          }
        });
    }

    function revealPage() {
      if (
        disposed ||
        started ||
        !element
      ) {
        return;
      }

      started = true;

      window.clearTimeout(fallbackTimer);

      timeline?.kill();

      timeline = createPageEntrance({
        element,
        reducedMotion: motionQuery.matches,
      });

      timeline.eventCallback(
        "onComplete",
        refreshAnimations
      );

      timeline.play();
    }

    function handlePreloaderStart() {
      if (
        disposed ||
        started ||
        !element ||
        motionQuery.matches
      ) {
        return;
      }

      gsap.set(element, {
        opacity: 0,
      });
    }

    function handleMotionChange() {
      if (
        !motionQuery.matches ||
        !element
      ) {
        return;
      }

      timeline?.kill();

      started = true;

      window.clearTimeout(fallbackTimer);

      gsap.set(element, {
        clearProps: "opacity,transform",
      });

      refreshAnimations();
    }

    window.addEventListener(
      "ya:preloader-start",
      handlePreloaderStart
    );

    window.addEventListener(
      "ya:preloader-complete",
      revealPage
    );

    motionQuery.addEventListener(
      "change",
      handleMotionChange
    );

    frame = requestAnimationFrame(() => {
      if (disposed || started) return;

      const preloaderActive =
        document.documentElement.hasAttribute(
          "data-preloader-active"
        );

      if (
        preloaderActive &&
        !motionQuery.matches
      ) {
        handlePreloaderStart();
      } else {
        revealPage();
      }
    });

    fallbackTimer = window.setTimeout(
      revealPage,
      pageTransitionConfig.preloader
        .fallbackDuration
    );

    return () => {
      disposed = true;

      cancelAnimationFrame(frame);

      cancelAnimationFrame(refreshFrame);

      window.clearTimeout(fallbackTimer);

      timeline?.kill();

      window.removeEventListener(
        "ya:preloader-start",
        handlePreloaderStart
      );

      window.removeEventListener(
        "ya:preloader-complete",
        revealPage
      );

      motionQuery.removeEventListener(
        "change",
        handleMotionChange
      );

      gsap.set(element, {
        clearProps: "opacity,transform",
      });
    };
  }, [pathname]);

  return containerRef;
}