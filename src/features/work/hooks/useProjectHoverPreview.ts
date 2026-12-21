"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  gsap,
} from "@/animations/gsap.config";

import {
  projectHoverConfig,
} from "../animations/project-hover.config";

export function useProjectHoverPreview(
  active: boolean
) {
  const previewRef =
    useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] =
    useState(false);

  const pointerRef = useRef({
    x: 0,
    y: 0,
    valid: false,
  });

  const moveRef = useRef<
    (() => void) | null
  >(null);

  useEffect(() => {
    const media = window.matchMedia(
      projectHoverConfig.mediaQuery
    );

    const update = () => {
      setEnabled(media.matches);
    };

    update();

    media.addEventListener(
      "change",
      update
    );

    return () => {
      media.removeEventListener(
        "change",
        update
      );
    };
  }, []);

  useEffect(() => {
    const preview = previewRef.current;

    if (!enabled || !preview) {
      return;
    }

    const config = projectHoverConfig;

    let positioned = false;

    gsap.set(preview, {
      x: 0,
      y: 0,
      autoAlpha: 0,
      scale: config.entrance.scale,
      transformOrigin: "center center",
    });

    const moveX = gsap.quickTo(
      preview,
      "x",
      {
        duration: config.movement.duration,
        ease: config.movement.ease,
      }
    );

    const moveY = gsap.quickTo(
      preview,
      "y",
      {
        duration: config.movement.duration,
        ease: config.movement.ease,
      }
    );

    const move = () => {
      const pointer = pointerRef.current;

      if (!pointer.valid) {
        return;
      }

      const width = preview.offsetWidth;
      const height = preview.offsetHeight;

      const padding =
        config.preview.viewportPadding;

      let x =
        pointer.x +
        config.preview.offsetX;

      let y =
        pointer.y +
        config.preview.offsetY;

      if (
        x + width >
        window.innerWidth - padding
      ) {
        x =
          pointer.x -
          width -
          config.preview.offsetX;
      }

      if (
        y + height >
        window.innerHeight - padding
      ) {
        y =
          pointer.y -
          height -
          config.preview.offsetY;
      }

      x = Math.max(
        padding,
        Math.min(
          x,
          window.innerWidth -
            width -
            padding
        )
      );

      y = Math.max(
        padding,
        Math.min(
          y,
          window.innerHeight -
            height -
            padding
        )
      );

      if (!positioned) {
        moveX(x, x);
        moveY(y, y);

        positioned = true;
      } else {
        moveX(x);
        moveY(y);
      }
    };

    moveRef.current = move;

    const onPointerMove = (
      event: PointerEvent
    ) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      pointerRef.current = {
        x: event.clientX,
        y: event.clientY,
        valid: true,
      };

      move();
    };

    const onResize = () => {
      move();
    };

    window.addEventListener(
      "pointermove",
      onPointerMove,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      onResize
    );

    return () => {
      window.removeEventListener(
        "pointermove",
        onPointerMove
      );

      window.removeEventListener(
        "resize",
        onResize
      );

      moveRef.current = null;

      moveX.tween.kill();
      moveY.tween.kill();

      gsap.killTweensOf(preview);
    };
  }, [enabled]);

  useEffect(() => {
    const preview = previewRef.current;

    if (!enabled || !preview) {
      return;
    }

    const config = projectHoverConfig;

    moveRef.current?.();

    const tween = gsap.to(preview, {
      autoAlpha:
        active && pointerRef.current.valid
          ? 1
          : 0,

      scale: active
        ? 1
        : config.exit.scale,

      duration: active
        ? config.entrance.duration
        : config.exit.duration,

      ease: active
        ? config.entrance.ease
        : config.exit.ease,

      overwrite: "auto",
    });

    return () => {
      tween.kill();
    };
  }, [active, enabled]);

  return {
    previewRef,
    enabled,
  };
}
