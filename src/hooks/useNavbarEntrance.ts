"use client";

import {
  useEffect,
  useRef,
  type RefObject,
} from "react";

import { gsap } from "@/animations/gsap.config";

import {
  prepareNavbarEntrance,
  createNavbarEntrance,
} from "@/animations/navbar.animations";

export function useNavbarEntrance(
  headerRef: RefObject<HTMLElement | null>
) {
  const completedRef = useRef(false);

  useEffect(() => {
    const header = headerRef.current;

    if (!header) return;

    const navbar =
      header.querySelector<HTMLElement>(
        "[data-navbar-inner]"
      );

    if (!navbar) return;

    let timeline: gsap.core.Timeline | null =
      null;

    let fallbackTimer = 0;
    let frame = 0;
    let disposed = false;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function revealNavbar() {
      if (
        disposed ||
        completedRef.current ||
        !navbar
      ) {
        return;
      }

      completedRef.current = true;

      window.clearTimeout(fallbackTimer);

      timeline?.kill();

      timeline = createNavbarEntrance({
        element: navbar,
        reducedMotion: motionQuery.matches,
      });

      timeline.play();
    }

    function handlePreloaderStart() {
      if (
        completedRef.current ||
        !navbar ||
        motionQuery.matches
      ) {
        return;
      }

      prepareNavbarEntrance(navbar);
    }

    function handleMotionChange() {
      if (!motionQuery.matches || !navbar) {
        return;
      }

      timeline?.kill();

      completedRef.current = true;

      window.clearTimeout(fallbackTimer);

      gsap.set(navbar, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        clearProps:
          "opacity,visibility,transform,transformOrigin",
      });
    }

    window.addEventListener(
      "ya:preloader-start",
      handlePreloaderStart
    );

    window.addEventListener(
      "ya:preloader-complete",
      revealNavbar
    );

    motionQuery.addEventListener(
      "change",
      handleMotionChange
    );

    frame = requestAnimationFrame(() => {
      if (disposed) return;

      const preloaderActive =
        document.documentElement.hasAttribute(
          "data-preloader-active"
        );

      if (completedRef.current) return;

      if (preloaderActive) {
        handlePreloaderStart();
      } else {
        revealNavbar();
      }
    });

    fallbackTimer = window.setTimeout(
      revealNavbar,
      5500
    );

    return () => {
      disposed = true;

      completedRef.current = false;

      cancelAnimationFrame(frame);

      window.clearTimeout(fallbackTimer);

      timeline?.kill();

      window.removeEventListener(
        "ya:preloader-start",
        handlePreloaderStart
      );

      window.removeEventListener(
        "ya:preloader-complete",
        revealNavbar
      );

      motionQuery.removeEventListener(
        "change",
        handleMotionChange
      );

      gsap.set(navbar, {
        clearProps:
          "opacity,visibility,transform,transformOrigin",
      });
    };
  }, [headerRef]);
}