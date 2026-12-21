"use client";

import Image from "next/image";

import {
  useId,
  useState,
} from "react";

import {
  MoveHorizontal,
  RotateCcw,
} from "lucide-react";

import type {
  ProjectComparison,
} from "@/types/projects";

import {
  useImageComparison,
} from "../hooks/useImageComparison";

import ComparisonHandle from "./ComparisonHandle";
import ComparisonLabels from "./ComparisonLabels";
import ProjectMedia from "./ProjectMedia";

import styles from "./before-after.module.css";

interface BeforeAfterComparisonProps {
  comparison: ProjectComparison;
  title: string;
}

export default function BeforeAfterComparison({
  comparison,
  title,
}: BeforeAfterComparisonProps) {
  const sliderId = useId();
  const descriptionId = useId();

  const {
    position,
    updatePosition,
    resetPosition,
  } = useImageComparison();

  const [failedImages, setFailedImages] =
    useState<string[]>([]);

  const beforeFailed = failedImages.includes(
    comparison.before.src
  );

  const afterFailed = failedImages.includes(
    comparison.after.src
  );

  const markImageFailed = (src: string) => {
    setFailedImages((previous) =>
      previous.includes(src)
        ? previous
        : [...previous, src]
    );
  };

  const verified =
    comparison.verified &&
    !comparison.before.temporary &&
    !comparison.after.temporary;

  const beforeLabel =
    verified ? "Before" : "Reference A";

  const afterLabel =
    verified ? "After" : "Reference B";

  if (
    !comparison.enabled ||
    beforeFailed ||
    afterFailed
  ) {
    const fallbackImage = afterFailed
      ? comparison.before
      : comparison.after;

    return (
      <div className={styles.fallback}>
        <ProjectMedia
          image={fallbackImage}
          title={title}
        />

        <p className={styles.fallbackNote}>
          Comparison preview is currently unavailable.
        </p>
      </div>
    );
  }

  return (
    <figure
      className={styles.comparison}
      data-project-comparison
    >
      <div className={styles.browserBar}>
        <div
          className={styles.browserDots}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </div>

        <span className={styles.browserLabel}>
          Design Comparison
        </span>

        <span className={styles.brand}>
          YA.
        </span>
      </div>

      <div
        className={styles.stage}
        data-comparison-stage
      >
        <div className={styles.afterImage}>
          <Image
            src={comparison.after.src}
            alt={comparison.after.alt}
            fill
            draggable={false}
            sizes="(max-width: 767px) 100vw, (max-width: 1200px) 90vw, 1200px"
            className={styles.image}
            onError={() =>
              markImageFailed(
                comparison.after.src
              )
            }
          />
        </div>

        <div
          className={styles.beforeImage}
          style={{
            clipPath:
              `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <Image
            src={comparison.before.src}
            alt={comparison.before.alt}
            fill
            draggable={false}
            sizes="(max-width: 767px) 100vw, (max-width: 1200px) 90vw, 1200px"
            className={styles.image}
            onError={() =>
              markImageFailed(
                comparison.before.src
              )
            }
          />
        </div>

        <ComparisonLabels
          verified={verified}
        />

        <ComparisonHandle
          position={position}
        />

        <input
          id={sliderId}
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          className={styles.rangeInput}
          aria-label={`${title} design comparison`}
          aria-describedby={descriptionId}
          aria-valuetext={`${beforeLabel} ${position} percent, ${afterLabel} ${100 - position} percent`}
          onChange={(event) =>
            updatePosition(
              Number(event.target.value)
            )
          }
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" ||
                event.key === "ArrowDown") {
              event.preventDefault();
              updatePosition(position - 5);
            }

            if (event.key === "ArrowRight" ||
                event.key === "ArrowUp") {
              event.preventDefault();
              updatePosition(position + 5);
            }
          }}
        />
      </div>

      <figcaption className={styles.footer}>
        <div className={styles.instructions}>
          <MoveHorizontal
            size={17}
            strokeWidth={1.6}
            aria-hidden="true"
          />

          <span id={descriptionId}>
            Drag or use arrow keys to compare
          </span>
        </div>

        <div
          className={styles.position}
          aria-hidden="true"
        >
          <span>{position}%</span>
          <span>/</span>
          <span>{100 - position}%</span>
        </div>

        <button
          type="button"
          className={styles.resetButton}
          onClick={resetPosition}
          aria-label="Reset comparison to the center"
          title="Reset comparison"
        >
          <RotateCcw
            size={15}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </button>
      </figcaption>

      {!verified && (
        <p className={styles.referenceNote}>
          Illustrative reference images.
          Not a verified before-and-after result.
        </p>
      )}
    </figure>
  );
}
