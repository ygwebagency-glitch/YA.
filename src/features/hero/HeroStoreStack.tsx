"use client";

import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";



import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  gsap,
  useGSAP,
} from "@/animations/gsap.config";

import type {
  HeroStore,
  HeroStorePosition,
} from "@/types/hero";

import { heroConfig } from "./hero.config";

import HeroStoreCard from "./HeroStoreCard";

import styles from "./hero.module.css";

interface HeroStoreStackProps {
  stores: HeroStore[];
}

const positions: HeroStorePosition[] = [
  "far-left",
  "left",
  "center",
  "right",
  "far-right",
];

export default function HeroStoreStack({
  stores,
}: HeroStoreStackProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const stageRef = useRef<HTMLDivElement>(null);

  const cardRefs =
    useRef<(HTMLDivElement | null)[]>([]);

  const initialIndex = Math.min(
    heroConfig.stack.initialActiveIndex,
    Math.max(0, stores.length - 1)
  );

  const [activeIndex, setActiveIndex] =
    useState(initialIndex);

  const touchStart = useRef<{x:number;y:number} | null>(null);
  const selectCard = useCallback((index: number) => {
    if (stores.length) setActiveIndex((index + stores.length) % stores.length);
  }, [stores.length]);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        let offset = index - activeIndex;

        if (offset > 2) {
          offset -= stores.length;
        }

        if (offset < -2) {
          offset += stores.length;
        }

        const position =
          positions[
            Math.max(0, Math.min(4, offset + 2))
          ];

        const config =
          heroConfig.stack.positions[position];

        gsap.set(card, {
  zIndex: config.zIndex,
  opacity: 1,
});

gsap.to(card, {
  xPercent: config.xPercent - 50,
  y: config.y,
  rotateY: config.rotateY,
  rotateZ: config.rotateZ,
  scale: config.scale,
  transformPerspective: 1800,
  opacity: 1,
  duration: reducedMotion ? 0 : 0.65,
  ease: "power3.out",
  overwrite: "auto",
});
      });
    },
    {
      scope: rootRef,
      dependencies: [activeIndex, stores.length],
    }
  );

  useGSAP(
    () => {
      const stage = stageRef.current;

      if (!stage) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const rotateX = gsap.quickTo(
            stage,
            "rotationX",
            {
              duration: 0.6,
              ease: "power3.out",
            }
          );

          const rotateY = gsap.quickTo(
            stage,
            "rotationY",
            {
              duration: 0.6,
              ease: "power3.out",
            }
          );

          const handleMove = (
            event: PointerEvent
          ) => {
            if (event.pointerType !== "mouse") {
              return;
            }

            const bounds =
              stage.getBoundingClientRect();

            const x =
              (event.clientX - bounds.left) /
                bounds.width -
              0.5;

            const y =
              (event.clientY - bounds.top) /
                bounds.height -
              0.5;

            rotateY(x * 8);
            rotateX(y * -6);
          };

          const handleLeave = () => {
            rotateX(0);
            rotateY(0);
          };

          stage.addEventListener(
            "pointermove",
            handleMove
          );

          stage.addEventListener(
            "pointerleave",
            handleLeave
          );

          return () => {
            stage.removeEventListener(
              "pointermove",
              handleMove
            );

            stage.removeEventListener(
              "pointerleave",
              handleLeave
            );

            rotateX.tween.kill();
            rotateY.tween.kill();

            gsap.set(stage, {
              clearProps: "transform",
            });
          };
        }
      );

      return () => media.revert();
    },
    { scope: rootRef }
  );

  function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectCard(activeIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectCard(activeIndex - 1);
    }

    if (event.key === "Home") {
      event.preventDefault();
      selectCard(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      selectCard(stores.length - 1);
    }
  }

  if (!stores.length) return null;

  return (
    <div
      ref={rootRef}
      className={styles.storeStack}
      role="region"
      aria-label="Interactive storefront showcase"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      data-hero-stack
    >
      <div
        className={styles.stackGlow}
        aria-hidden="true"
      />

      {/* Desktop storefront stack */}

      <div className={styles.desktopStack}>
        <div
          ref={stageRef}
          className={styles.stackStage}
          onTouchStart={(e) => { const t = e.touches[0]; touchStart.current = {x:t.clientX,y:t.clientY}; }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(e) => { const p = touchStart.current; touchStart.current = null; const t = e.changedTouches[0]; if (p && t && Math.abs(t.clientX-p.x)>40 && Math.abs(t.clientX-p.x)>Math.abs(t.clientY-p.y)*1.4) selectCard(activeIndex+(t.clientX<p.x?1:-1)); }}
        >
          {stores.map((store, index) => (
            <div
              key={store.id}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              className={styles.storePosition}
              data-active={index === activeIndex}
            >
              <HeroStoreCard
                store={store}
                active={index === activeIndex}
                onSelect={() => selectCard(index)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Shared navigation controls */}

      <div className={styles.stackControls}>
        <button
          type="button"
          className={styles.stackArrow}
          onClick={() =>
            selectCard(activeIndex - 1)
          }
          aria-label="Previous storefront"
        >
          <ChevronLeft
            size={19}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </button>

        <div className={styles.stackPagination}>
          {stores.map((store, index) => (
            <button
              key={store.id}
              type="button"
              className={styles.paginationButton}
              aria-label={`Show ${store.title}`}
              aria-current={
                index === activeIndex
                  ? "true"
                  : undefined
              }
              onClick={() => selectCard(index)}
            >
              <span
                className={[
                  styles.paginationDot,
                  index === activeIndex
                    ? styles.paginationDotActive
                    : "",
                ].filter(Boolean).join(" ")}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.stackArrow}
          onClick={() =>
            selectCard(activeIndex + 1)
          }
          aria-label="Next storefront"
        >
          <ChevronRight
            size={19}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </button>
      </div>

      <p
        className={styles.stackCaption}
        aria-live="polite"
      >
        {stores[activeIndex]?.title}
      </p>
    </div>
  );
}
