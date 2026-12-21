"use client";

import { useEffect, useRef } from "react";

import { navbarConfig } from "@/config/navbar.config";

function interpolate(
  start: number,
  end: number,
  progress: number
): number {
  return start + (end - start) * progress;
}

function clamp(
  value: number,
  min: number,
  max: number
): number {
  return Math.min(Math.max(value, min), max);
}

export function useNavbarScroll() {
  const headerRef =
    useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;

    if (!header) return;

    let frame = 0;

    const mobileQuery = window.matchMedia(
      "(max-width: 1023px)"
    );

    const reducedMotionQuery =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

    function updateNavbar() {
      if (!header) return;

      const scrollY = Math.max(
        window.scrollY,
        0
      );

      const scrollConfig =
        navbarConfig.scroll;

      let progress = clamp(
        (scrollY - scrollConfig.start) /
          (scrollConfig.end -
            scrollConfig.start),
        0,
        1
      );

      if (reducedMotionQuery.matches) {
        progress =
          scrollY >=
          scrollConfig.activeThreshold
            ? 1
            : 0;
      }

      const dimensions =
        mobileQuery.matches
          ? navbarConfig.mobile
          : navbarConfig.desktop;

      const height = interpolate(
        dimensions.initialHeight,
        dimensions.compactHeight,
        progress
      );

      const top = interpolate(
        dimensions.initialTop,
        dimensions.compactTop,
        progress
      );

      const opacity = interpolate(
        navbarConfig.glass.initialOpacity,
        navbarConfig.glass.compactOpacity,
        progress
      );

      const blur = interpolate(
        navbarConfig.glass.initialBlur,
        navbarConfig.glass.compactBlur,
        progress
      );

      const shadow = interpolate(
        navbarConfig.shadow.initialOpacity,
        navbarConfig.shadow.compactOpacity,
        progress
      );

      const border = interpolate(
        navbarConfig.border.initialOpacity,
        navbarConfig.border.compactOpacity,
        progress
      );

      header.style.setProperty(
        "--navbar-height",
        `${height.toFixed(2)}px`
      );

      header.style.setProperty(
        "--navbar-top",
        `${top.toFixed(2)}px`
      );

      header.style.setProperty(
        "--navbar-opacity",
        opacity.toFixed(3)
      );

      header.style.setProperty(
        "--navbar-blur",
        `${blur.toFixed(2)}px`
      );

      header.style.setProperty(
        "--navbar-shadow-opacity",
        shadow.toFixed(3)
      );

      header.style.setProperty(
        "--navbar-border-opacity",
        border.toFixed(3)
      );
    }

    function scheduleUpdate() {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        updateNavbar();
      });
    }

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleUpdate
    );

    window.addEventListener(
      "ya:preloader-complete",
      scheduleUpdate
    );

    mobileQuery.addEventListener(
      "change",
      scheduleUpdate
    );

    reducedMotionQuery.addEventListener(
      "change",
      scheduleUpdate
    );

    updateNavbar();

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener(
        "scroll",
        scheduleUpdate
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      window.removeEventListener(
        "ya:preloader-complete",
        scheduleUpdate
      );

      mobileQuery.removeEventListener(
        "change",
        scheduleUpdate
      );

      reducedMotionQuery.removeEventListener(
        "change",
        scheduleUpdate
      );

      const properties = [
        "--navbar-height",
        "--navbar-top",
        "--navbar-opacity",
        "--navbar-blur",
        "--navbar-shadow-opacity",
        "--navbar-border-opacity",
      ];

      properties.forEach((property) => {
        header.style.removeProperty(property);
      });
    };
  }, []);

  return headerRef;
}