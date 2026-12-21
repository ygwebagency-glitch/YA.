"use client";

import {
  useEffect,
  type RefObject,
} from "react";

import {
  gsap,
  ScrollTrigger,
} from "@/animations/gsap.config";

export function useJourneyAnimation(
  rootRef: RefObject<HTMLDivElement | null>,
  pathRef: RefObject<SVGPathElement | null>
) {
  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;

    if (!root || !path) return;

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let cleanup: (() => void) | undefined;

    function setup() {
      cleanup?.();
      cleanup = undefined;

      if (!root || !path) return;

      const nodes = Array.from(
        root.querySelectorAll<HTMLElement>(
          "[data-journey-node]"
        )
      );

      if (media.matches) {
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "";

        nodes.forEach(node => {
          node.removeAttribute("data-active");
        });

        root.style.removeProperty(
          "--journey-progress"
        );

        return;
      }

      const length = path.getTotalLength();

      if (!length) return;

      const context = gsap.context(() => {
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        function update(progress: number) {
          if (!root) return;

          root.style.setProperty(
            "--journey-progress",
            `${progress * 100}%`
          );

          nodes.forEach((node, index) => {
            const threshold =
              (index + 0.5) / nodes.length;

            node.dataset.active = String(
              progress >= threshold
            );
          });
        }

        update(0);

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",

          scrollTrigger: {
            trigger: root,
            start: "top 65%",
            end: "bottom 45%",
            scrub: 0.65,
            invalidateOnRefresh: true,

            onUpdate: self => {
              update(self.progress);
            },

            onRefresh: self => {
              update(self.progress);
            },
          },
        });
      }, root);

      let frame = 0;

      function refresh() {
        cancelAnimationFrame(frame);

        frame = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      }

      const observer = new ResizeObserver(
        refresh
      );

      observer.observe(root);

      window.addEventListener(
        "ya:preloader-complete",
        refresh
      );

      cleanup = () => {
        cancelAnimationFrame(frame);

        observer.disconnect();

        window.removeEventListener(
          "ya:preloader-complete",
          refresh
        );

        context.revert();

        nodes.forEach(node => {
          node.removeAttribute("data-active");
        });

        root.style.removeProperty(
          "--journey-progress"
        );
      };
    }

    setup();

    media.addEventListener("change", setup);

    return () => {
      media.removeEventListener(
        "change",
        setup
      );

      cleanup?.();
    };
  }, [rootRef, pathRef]);
}