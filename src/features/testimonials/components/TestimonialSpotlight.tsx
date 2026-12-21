"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";

import Image from "next/image";

import {
  Quote,
  Star,
  ChevronLeft,
  ChevronRight,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import type {
  Testimonial,
} from "@/types/testimonials";

import styles from "../testimonials.module.css";

interface Props {
  items: Testimonial[];
  preview: boolean;
}

export default function TestimonialSpotlight({
  items,
  preview,
}: Props) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const start = useRef<{
    x: number;
    y: number;
  } | null>(null);

  const total = items.length;

  function move(step: number) {
    if (total < 2) return;

    setDirection(step > 0 ? 1 : -1);

    setActive(
      (current) =>
        (current + step + total) % total
    );
  }

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (event.pointerType !== "touch") return;

    start.current = {
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerUp(
    event: PointerEvent<HTMLDivElement>
  ) {
    const point = start.current;
    start.current = null;

    if (!point) return;

    const dx = event.clientX - point.x;
    const dy = event.clientY - point.y;

    if (
      Math.abs(dx) > 45 &&
      Math.abs(dx) > Math.abs(dy) * 1.4
    ) {
      move(dx < 0 ? 1 : -1);
    }
  }

  if (!total) return null;

  const index = Math.min(active, total - 1);

  return (
    <div
      className={styles.carousel}
      role="group"
      aria-roledescription="carousel"
      aria-label="Client experiences"
      data-testimonials-reveal
      data-direction={direction}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        }

        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
      }}
    >
      <div
        className={styles.stage}
        aria-live="polite"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          start.current = null;
        }}
      >
        {items.map((item, i) => {
          const selected = i === index;

          const rating =
            item.rating !== null &&
            Number.isInteger(item.rating) &&
            item.rating >= 1 &&
            item.rating <= 5
              ? item.rating
              : null;

          return (
            <article
              key={item.id}
              className={styles.slide}
              data-active={selected}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              aria-hidden={!selected}
            >
              <div className={styles.cardTop}>
                <Quote
                  size={32}
                  aria-hidden="true"
                />

                {!preview && rating !== null && (
                  <div
                    className={styles.stars}
                    role="img"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {Array.from(
                      { length: 5 },
                      (_, star) => (
                        <Star
                          key={star}
                          size={15}
                          fill={
                            star < rating
                              ? "currentColor"
                              : "none"
                          }
                          aria-hidden="true"
                        />
                      )
                    )}
                  </div>
                )}

                {preview && (
                  <span className={styles.preview}>
                    DESIGN PREVIEW
                  </span>
                )}
              </div>

              <blockquote className={styles.quote}>
                {item.quote}
              </blockquote>

              <div className={styles.identity}>
                <div className={styles.avatar}>
                  {item.avatar ? (
                    <Image
                      src={item.avatar}
                      alt=""
                      width={44}
                      height={44}
                    />
                  ) : (
                    <UserRound
                      size={20}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className={styles.person}>
                  <p className={styles.name}>
                    {item.name}
                  </p>

                  <p className={styles.role}>
                    {[item.role, item.company]
                      .filter(Boolean)
                      .join(" / ")}
                  </p>
                </div>

                {!preview && item.verified && (
                  <ShieldCheck
                    size={18}
                    className={styles.verified}
                    aria-label="Verified client feedback"
                  />
                )}
              </div>

              <p className={styles.project}>
                {item.project}
              </p>
            </article>
          );
        })}
      </div>

      {total > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Previous testimonial"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={19} />
          </button>

          <span
            className={styles.counter}
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, "0")}
            {" / "}
            {String(total).padStart(2, "0")}
          </span>

          <button
            type="button"
            className={styles.arrow}
            aria-label="Next testimonial"
            onClick={() => move(1)}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      )}
    </div>
  );
}