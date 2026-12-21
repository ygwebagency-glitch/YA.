"use client";

import { useEffect, useRef } from "react";

import { gsap } from "@/animations/gsap.config";

import { cursorConfig } from "@/config/cursor.config";

type CursorMode =
  | "default"
  | "interactive"
  | "project";

export function useCustomCursor() {
  const rootRef =
    useRef<HTMLDivElement>(null);

  const dotRef =
    useRef<HTMLDivElement>(null);

  const ringRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!root || !dot || !ring) return;

    const html = document.documentElement;

    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let enabled = false;
    let visible = false;

    let currentMode: CursorMode = "default";

    let moveDotX:
      ReturnType<typeof gsap.quickTo> | null =
      null;

    let moveDotY:
      ReturnType<typeof gsap.quickTo> | null =
      null;

    let moveRingX:
      ReturnType<typeof gsap.quickTo> | null =
      null;

    let moveRingY:
      ReturnType<typeof gsap.quickTo> | null =
      null;

    function hideCursor() {
      visible = false;

      html.removeAttribute(
        "data-custom-cursor"
      );

      gsap.set(root, {
        autoAlpha: 0,
      });
    }

    function setMode(mode: CursorMode) {
      if (mode === currentMode) return;

      currentMode = mode;

      root!.dataset.cursorMode = mode;

      const size =
        mode === "project"
          ? cursorConfig.sizes.project
          : mode === "interactive"
            ? cursorConfig.sizes.interactive
            : cursorConfig.sizes.default;

      gsap.to(ring, {
        width: size,
        height: size,
        duration:
          cursorConfig.animation.stateDuration,
        ease: cursorConfig.animation.ease,
        overwrite: "auto",
      });
    }

    function handlePointerMove(
      event: PointerEvent
    ) {
      if (
        !enabled ||
        event.pointerType !== "mouse"
      ) {
        hideCursor();

        return;
      }

      if (
        html.hasAttribute(
          "data-preloader-active"
        ) ||
        document.querySelector("dialog[open]")
      ) {
        hideCursor();

        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) {
        hideCursor();

        return;
      }

      if (
        target.closest(
          cursorConfig.selectors.native
        )
      ) {
        hideCursor();

        return;
      }

      const x = event.clientX;
      const y = event.clientY;

      if (!visible) {
        gsap.set([dot, ring], {
          x,
          y,
        });

        visible = true;

        html.setAttribute(
          "data-custom-cursor",
          "true"
        );

        gsap.set(root, {
          autoAlpha: 1,
        });
      }

      moveDotX?.(x);
      moveDotY?.(y);

      moveRingX?.(x);
      moveRingY?.(y);

      if (
        target.closest(
          '[data-cursor="project"]'
        )
      ) {
        setMode("project");
      } else if (
        target.closest(
          cursorConfig.selectors.interactive
        )
      ) {
        setMode("interactive");
      } else {
        setMode("default");
      }
    }

    function handlePointerDown(
      event: PointerEvent
    ) {
      if (
        !enabled ||
        !visible ||
        event.pointerType !== "mouse"
      ) {
        return;
      }

      gsap.to(ring, {
        scale: 0.85,
        duration: 0.15,
        overwrite: "auto",
      });
    }

    function handlePointerUp() {
      if (!enabled) return;

      gsap.to(ring, {
        scale: 1,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    function updateAvailability() {
      enabled =
        pointerQuery.matches &&
        !motionQuery.matches;

      if (!enabled) {
        hideCursor();
      }
    }

    gsap.set(root, {
      autoAlpha: 0,
    });

    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
    });

    gsap.set(ring, {
      width: cursorConfig.sizes.default,
      height: cursorConfig.sizes.default,
    });

    moveDotX = gsap.quickTo(dot, "x", {
      duration:
        cursorConfig.animation.dotDuration,
      ease: cursorConfig.animation.ease,
    });

    moveDotY = gsap.quickTo(dot, "y", {
      duration:
        cursorConfig.animation.dotDuration,
      ease: cursorConfig.animation.ease,
    });

    moveRingX = gsap.quickTo(ring, "x", {
      duration:
        cursorConfig.animation.ringDuration,
      ease: cursorConfig.animation.ease,
    });

    moveRingY = gsap.quickTo(ring, "y", {
      duration:
        cursorConfig.animation.ringDuration,
      ease: cursorConfig.animation.ease,
    });

    function handleVisibilityChange() {
      if (document.hidden) {
        hideCursor();
      }
    }

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    window.addEventListener(
      "pointerup",
      handlePointerUp
    );

    window.addEventListener(
      "pointercancel",
      hideCursor
    );

    window.addEventListener(
      "blur",
      hideCursor
    );

    html.addEventListener(
      "pointerleave",
      hideCursor
    );

    window.addEventListener(
      "ya:preloader-start",
      hideCursor
    );

    window.addEventListener(
      "ya:scroll-lock",
      hideCursor
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    pointerQuery.addEventListener(
      "change",
      updateAvailability
    );

    motionQuery.addEventListener(
      "change",
      updateAvailability
    );

    updateAvailability();

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      window.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      window.removeEventListener(
        "pointerup",
        handlePointerUp
      );

      window.removeEventListener(
        "pointercancel",
        hideCursor
      );

      window.removeEventListener(
        "blur",
        hideCursor
      );

      html.removeEventListener(
        "pointerleave",
        hideCursor
      );

      window.removeEventListener(
        "ya:preloader-start",
        hideCursor
      );

      window.removeEventListener(
        "ya:scroll-lock",
        hideCursor
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      pointerQuery.removeEventListener(
        "change",
        updateAvailability
      );

      motionQuery.removeEventListener(
        "change",
        updateAvailability
      );

      gsap.killTweensOf([root, dot, ring]);

      html.removeAttribute(
        "data-custom-cursor"
      );
    };
  }, []);

  return {
    rootRef,
    dotRef,
    ringRef,
  };
}