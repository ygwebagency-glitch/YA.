"use client";

import {
  useCallback,
  useEffect,
  useRef,
} from "react";



interface UseServicesStackOptions {
  total: number;
  activeIndex: number;
  onActiveChange: (index: number) => void;
}

export function useServicesStack({
  total,
  activeIndex,
  onActiveChange,
}: UseServicesStackOptions) {
  const stackRef = useRef<HTMLDivElement>(null);

  const itemRefs = useRef<
    Array<HTMLDivElement | null>
  >([]);

  const frameRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const lockUntilRef = useRef(0);



  const registerItem = useCallback(
    (
      index: number,
      element: HTMLDivElement | null
    ) => {
      itemRefs.current[index] = element;
    },
    []
  );

  /*
   * Calculate the original document position.
   * Sticky elements may currently overlap, so
   * their visible bounding rectangles cannot
   * be used as direct navigation targets.
   */

  const getCardTarget = useCallback(
    (index: number): number | null => {
      const stack = stackRef.current;
      const element = itemRefs.current[index];

      if (!stack || !element) {
        return null;
      }

      const stackTop =
        stack.getBoundingClientRect().top +
        window.scrollY;

      const stackStyle =
        window.getComputedStyle(stack);

      const gap =
        parseFloat(stackStyle.rowGap) || 0;

      let originalTop =
        stackTop +
        (parseFloat(stackStyle.paddingTop) || 0);

      for (let i = 0; i < index; i++) {
        const previous = itemRefs.current[i];

        if (!previous) {
          continue;
        }

        const previousStyle =
          window.getComputedStyle(previous);

        originalTop +=
          previous.offsetHeight +
          (parseFloat(previousStyle.marginTop) || 0) +
          (parseFloat(previousStyle.marginBottom) || 0) +
          gap;
      }

      const style =
        window.getComputedStyle(element);

      const stickyTop =
        style.position === "sticky"
          ? parseFloat(style.top) || 100
          : 100;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );

      return Math.min(
        maxScroll,
        Math.max(0, originalTop - stickyTop)
      );
    },
    []
  );

  const selectCard = useCallback(
    (index: number) => {
      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= total
      ) {
        return;
      }

      if (window.matchMedia("(max-width: 767px)").matches) { onActiveChange(index); return; }

      const target = getCardTarget(index);

      if (target === null) {
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      targetRef.current = target;
      lockUntilRef.current =
        performance.now() + 1800;

      onActiveChange(index);

      window.scrollTo({
        top: target,
        behavior: reducedMotion
          ? "instant"
          : "smooth",
      });
    },
    [
      total,
      getCardTarget,
      onActiveChange,

    ]
  );

  useEffect(() => {
    const updateActiveCard = () => {
      frameRef.current = 0;
      if (window.matchMedia("(max-width: 767px)").matches) return;

      const stack = stackRef.current;

      if (!stack || total === 0) {
        return;
      }

      if (targetRef.current !== null) {
        const reached =
          Math.abs(
            window.scrollY - targetRef.current
          ) <= 4;

        if (
          !reached &&
          performance.now() < lockUntilRef.current
        ) {
          frameRef.current =
            window.requestAnimationFrame(
              updateActiveCard
            );

          return;
        }

        targetRef.current = null;
        lockUntilRef.current = 0;
      }

      const bounds =
        stack.getBoundingClientRect();

      if (
        bounds.top > window.innerHeight ||
        bounds.bottom < 0
      ) {
        return;
      }

      let nextIndex = 0;

      for (let index = 0; index < total; index++) {
        const target = getCardTarget(index);

        if (
          target !== null &&
          window.scrollY + 24 >= target
        ) {
          nextIndex = index;
        }
      }

      if (nextIndex !== activeIndex) {
        onActiveChange(nextIndex);
      }
    };

    const requestUpdate = () => {
      if (frameRef.current !== 0) {
        return;
      }

      frameRef.current =
        window.requestAnimationFrame(
          updateActiveCard
        );
    };

    const cancelNavigationLock = () => {
      targetRef.current = null;
      lockUntilRef.current = 0;
      requestUpdate();
    };

    window.addEventListener(
      "scroll",
      requestUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      cancelNavigationLock
    );

    window.addEventListener(
      "wheel",
      cancelNavigationLock,
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      cancelNavigationLock,
      { passive: true }
    );

    const observer =
      new ResizeObserver(requestUpdate);

    if (stackRef.current) {
      observer.observe(stackRef.current);
    }

    requestUpdate();

    return () => {
      window.removeEventListener(
        "scroll",
        requestUpdate
      );

      window.removeEventListener(
        "resize",
        cancelNavigationLock
      );

      window.removeEventListener(
        "wheel",
        cancelNavigationLock
      );

      window.removeEventListener(
        "touchstart",
        cancelNavigationLock
      );

      observer.disconnect();

      if (frameRef.current) {
        window.cancelAnimationFrame(
          frameRef.current
        );

        frameRef.current = 0;
      }
    };
  }, [
    total,
    activeIndex,
    onActiveChange,
    getCardTarget,
  ]);

  return {
    stackRef,
    registerItem,
    selectCard,
  };
}
