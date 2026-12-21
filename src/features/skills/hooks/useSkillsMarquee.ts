"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

export function useSkillsMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] =
    useState(false);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.01,
      }
    );

    observer.observe(element);

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setReducedMotion(preference.matches);
    };

    updatePreference();

    preference.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      observer.disconnect();

      preference.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  return {
    containerRef,
    paused,
    reducedMotion,
    running: visible && !paused && !reducedMotion,
    togglePaused: () => setPaused((value) => !value),
  };
}
