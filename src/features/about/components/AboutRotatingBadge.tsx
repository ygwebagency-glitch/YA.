"use client";

import { useId, useState } from "react";

import { aboutConfig } from "../about.config";

import styles from "./about-portrait.module.css";

export default function AboutRotatingBadge() {
  const circleId = useId();
  const [paused, setPaused] = useState(false);

  return (
    <button
      type="button"
      className={styles.rotatingBadge}
      data-paused={paused}
      aria-label={
        paused
          ? "Resume decorative badge animation"
          : "Pause decorative badge animation"
      }
      onClick={() => setPaused((value) => !value)}
    >
      <svg
        className={styles.badgeRing}
        viewBox="0 0 120 120"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <path
            id={circleId}
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>

        <circle
          cx="60"
          cy="60"
          r="58"
          className={styles.badgeOuterCircle}
        />

        <circle
          cx="60"
          cy="60"
          r="34"
          className={styles.badgeInnerCircle}
        />

        <text
          className={styles.badgeText}
          textLength="270"
          lengthAdjust="spacing"
        >
          <textPath href={`#${circleId}`}>
            {aboutConfig.rotatingBadge.text}
          </textPath>
        </text>
      </svg>

      <span
        className={styles.badgeLogo}
        aria-hidden="true"
      >
        YA<span>.</span>
      </span>
    </button>
  );
}
