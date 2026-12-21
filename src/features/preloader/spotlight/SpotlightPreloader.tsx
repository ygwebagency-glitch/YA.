"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";

import SpotlightLogo from "./SpotlightLogo";
import SpotlightCounter from "./SpotlightCounter";

import { spotlightConfig } from "./spotlight.config";
import { createSpotlightAnimation } from "./spotlight.animations";

import styles from "./spotlight.module.css";

export default function SpotlightPreloader() {
  const rootRef = useRef<HTMLDivElement>(null);

  const timelineRef =
    useRef<gsap.core.Timeline | null>(null);

  const completedRef = useRef(false);

  const [visible, setVisible] = useState(true);

  const completeIntro = useCallback(() => {
    if (completedRef.current) return;

    completedRef.current = true;

    timelineRef.current?.kill();

    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const root = rootRef.current;

    if (!root) return;

    completedRef.current = false;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow =
      html.style.overflow;

    const previousBodyOverflow =
      body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    // Lock scrolling without modifying
    // React-managed homepage attributes.

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    html.setAttribute(
      "data-preloader-active",
      "true"
    );

    window.dispatchEvent(
      new Event("ya:preloader-start")
    );

    root.focus({
      preventScroll: true,
    });

    // Start the Spotlight animation.

    const context = gsap.context(() => {
      timelineRef.current =
        createSpotlightAnimation({
          root,
          reducedMotion:
            motionPreference.matches,
          onComplete: completeIntro,
        });

      timelineRef.current.play();
    }, root);

    // Keyboard accessibility.

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        completeIntro();
        return;
      }

      // Keep keyboard focus inside the loader.

      if (event.key === "Tab") {
        event.preventDefault();

        const skipButton =
          root?.querySelector<HTMLButtonElement>(
            "button"
          );

        skipButton?.focus({
          preventScroll: true,
        });
      }
    }

    function handleFocusIn(
      event: FocusEvent
    ) {
      if (
        event.target instanceof Node &&
        !root?.contains(event.target)
      ) {
        root?.focus({
          preventScroll: true,
        });
      }
    }

    function handleMotionChange() {
      if (motionPreference.matches) {
        completeIntro();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    document.addEventListener(
      "focusin",
      handleFocusIn
    );

    motionPreference.addEventListener(
      "change",
      handleMotionChange
    );

    // Safety fallback.

    const fallbackTimer =
      window.setTimeout(
        completeIntro,
        5000
      );

    return () => {
      window.clearTimeout(fallbackTimer);

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.removeEventListener(
        "focusin",
        handleFocusIn
      );

      motionPreference.removeEventListener(
        "change",
        handleMotionChange
      );

      timelineRef.current?.kill();
      timelineRef.current = null;

      context.revert();

      html.style.overflow =
        previousHtmlOverflow;

      body.style.overflow =
        previousBodyOverflow;

      html.removeAttribute(
        "data-preloader-active"
      );

      window.dispatchEvent(
        new Event("ya:preloader-complete")
      );

      if (
        previousFocus &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({
          preventScroll: true,
        });
      }
    };
  }, [visible, completeIntro]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className={styles.preloader}
      role="dialog"
      aria-modal="true"
      aria-label={
        spotlightConfig.accessibility.loadingLabel
      }
      tabIndex={-1}
      data-lenis-prevent
    >
      <div className={styles.center}>
        <SpotlightLogo />
        <SpotlightCounter />
      </div>

      <div
        className={styles.footer}
        data-spotlight-footer
      >
        <span className={styles.loadingLabel}>
          {spotlightConfig.brand.loadingLabel}
        </span>

        <button
          type="button"
          className={styles.skipButton}
          onClick={completeIntro}
          aria-label={
            spotlightConfig.accessibility.skipLabel
          }
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}