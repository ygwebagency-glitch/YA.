"use client";

import {
  useId,
  useRef,
} from "react";

import type {
  ProcessStep,
} from "@/types/process";

import {
  useJourneyAnimation,
} from "../hooks/useJourneyAnimation";

import ProcessStage from "./ProcessStage";

import styles from "../process-page.module.css";

function createJourneyPath(total: number) {
  if (total < 1) return "";

  const height = total * 200;

  let path = "M 500 0 L 500 100";

  for (
    let index = 0;
    index < total - 1;
    index++
  ) {
    const start = index * 200 + 100;

    const direction =
      index % 2 === 0 ? 1 : -1;

    const bend = 500 + direction * 90;

    path +=
      ` C 500 ${start + 45},` +
      ` ${bend} ${start + 45},` +
      ` ${bend} ${start + 100}`;

    path +=
      ` C ${bend} ${start + 155},` +
      ` 500 ${start + 155},` +
      ` 500 ${start + 200}`;
  }

  path += ` L 500 ${height}`;

  return path;
}

export default function ProcessRoadmap({
  steps,
}: {
  steps: readonly ProcessStep[];
}) {
  const rootRef =
    useRef<HTMLDivElement>(null);

  const pathRef =
    useRef<SVGPathElement>(null);

  const gradientId = useId();

  useJourneyAnimation(rootRef, pathRef);

  if (!steps.length) return null;

  const path = createJourneyPath(
    steps.length
  );

  return (
    <div
      ref={rootRef}
      className={styles.roadmap}
    >
      <svg
        className={styles.journeySvg}
        viewBox={
          `0 0 1000 ${steps.length * 200}`
        }
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#e8845c"
            />

            <stop
              offset="100%"
              stopColor="#e9d8b4"
            />
          </linearGradient>
        </defs>

        <path
          d={path}
          className={styles.pathGlow}
          vectorEffect="non-scaling-stroke"
        />

        <path
          d={path}
          className={styles.pathTrack}
          vectorEffect="non-scaling-stroke"
        />

        <path
          ref={pathRef}
          d={path}
          className={styles.pathProgress}
          stroke={`url(#${gradientId})`}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div
        className={styles.mobileTrack}
        aria-hidden="true"
      >
        <span />
      </div>

      <ol className={styles.stages}>
        {steps.map((step, index) => (
          <ProcessStage
            key={step.id}
            step={step}
            index={index}
            total={steps.length}
          />
        ))}
      </ol>
    </div>
  );
}