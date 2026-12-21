"use client";

import { useRef } from "react";

import {
  gsap,
  useGSAP,
} from "@/animations/gsap.config";

import {
  magneticConfig,
} from "@/config/magnetic.config";

export default function useMagnetic<
  T extends HTMLElement = HTMLDivElement
>() {
  const rootRef = useRef<T>(null);

  useGSAP(
    () => {
      const root = rootRef.current;

      if (!root) return;

      const target =
        root.querySelector<HTMLElement>(
          "[data-magnetic-target]"
        );

      if (!target) return;

      const media = gsap.matchMedia();

      media.add(
        magneticConfig.mediaQuery,
        () => {
          const moveX = gsap.quickTo(
            target,
            "x",
            {
              duration:
                magneticConfig.moveDuration,
              ease:
                magneticConfig.moveEase,
            }
          );

          const moveY = gsap.quickTo(
            target,
            "y",
            {
              duration:
                magneticConfig.moveDuration,
              ease:
                magneticConfig.moveEase,
            }
          );

          let returnTween:
            gsap.core.Tween | null = null;

          const clamp = gsap.utils.clamp(
            -magneticConfig.maxDistance,
            magneticConfig.maxDistance
          );

          function handleMove(
            event: PointerEvent
          ) {
            if (
              event.pointerType !== "mouse"
            ) {
              return;
            }

            returnTween?.kill();

            const bounds =
              root!.getBoundingClientRect();

            const x =
              event.clientX -
              bounds.left -
              bounds.width / 2;

            const y =
              event.clientY -
              bounds.top -
              bounds.height / 2;

            moveX(
              clamp(
                x * magneticConfig.strength
              )
            );

            moveY(
              clamp(
                y * magneticConfig.strength
              )
            );
          }

          function handleLeave() {
            moveX.tween.pause();
            moveY.tween.pause();

            returnTween?.kill();

            returnTween = gsap.to(target, {
              x: 0,
              y: 0,

              duration:
                magneticConfig.returnDuration,

              ease:
                magneticConfig.returnEase,

              overwrite: "auto",
            });
          }

          root.addEventListener(
            "pointermove",
            handleMove
          );

          root.addEventListener(
            "pointerleave",
            handleLeave
          );

          root.addEventListener(
            "pointercancel",
            handleLeave
          );

          root.addEventListener(
            "focusout",
            handleLeave
          );

          window.addEventListener(
            "blur",
            handleLeave
          );

          return () => {
            root.removeEventListener(
              "pointermove",
              handleMove
            );

            root.removeEventListener(
              "pointerleave",
              handleLeave
            );

            root.removeEventListener(
              "pointercancel",
              handleLeave
            );

            root.removeEventListener(
              "focusout",
              handleLeave
            );

            window.removeEventListener(
              "blur",
              handleLeave
            );

            returnTween?.kill();

            moveX.tween.kill();
            moveY.tween.kill();

            gsap.set(target, {
              clearProps: "transform",
            });
          };
        }
      );

      return () => media.revert();
    },
    {
      scope: rootRef,
    }
  );

  return rootRef;
}
