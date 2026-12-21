"use client";

import { useRef } from "react";

import {
  gsap,
  useGSAP,
} from "@/animations/gsap.config";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

export default function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.6,
  className,
}: AnimatedCounterProps) {
  const counterRef =
    useRef<HTMLSpanElement>(null);

  const precision = Math.min(
    4,
    Math.max(0, Math.floor(decimals))
  );

  const formatValue = (number: number) =>
    `${prefix}${number.toFixed(precision)}${suffix}`;

  useGSAP(
    () => {
      const element = counterRef.current;

      if (!element) return;

      const format = (number: number) =>
        `${prefix}${number.toFixed(precision)}${suffix}`;

      const media = gsap.matchMedia();

      media.add(
        {
          reduced:
            "(prefers-reduced-motion: reduce)",
          animated:
            "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          if (context.conditions?.reduced) {
            element.textContent = format(value);
            return;
          }

          const counter = { current: 0 };

          let tween: gsap.core.Tween | null = null;

          element.textContent = format(0);

          const observer = new IntersectionObserver(
            ([entry]) => {
              if (!entry.isIntersecting) return;

              observer.disconnect();

              tween = gsap.to(counter, {
                current: value,
                duration,
                ease: "power2.out",

                onUpdate: () => {
                  element.textContent =
                    format(counter.current);
                },

                onComplete: () => {
                  element.textContent =
                    format(value);
                },
              });
            },
            {
              threshold: 0.35,
            }
          );

          observer.observe(element);

          return () => {
            observer.disconnect();
            tween?.kill();

            element.textContent = format(value);
          };
        }
      );

      return () => media.revert();
    },
    {
      scope: counterRef,
      dependencies: [
        value,
        prefix,
        suffix,
        precision,
        duration,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <span
      className={className}
      aria-label={formatValue(value)}
    >
      <span
        ref={counterRef}
        aria-hidden="true"
      >
        {formatValue(value)}
      </span>
    </span>
  );
}
