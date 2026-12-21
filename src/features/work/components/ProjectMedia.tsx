"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ImageIcon,
  Monitor,
} from "lucide-react";

import type {
  ProjectImage,
} from "@/types/projects";

import styles from "./project-media.module.css";

interface ProjectMediaProps {
  image: ProjectImage;
  title: string;
  priority?: boolean;
}

export default function ProjectMedia({
  image,
  title,
  priority = false,
}: ProjectMediaProps) {
  const [failedSource, setFailedSource] =
    useState<string | null>(null);

  const imageFailed =
    failedSource === image.src;

  return (
    <div
      className={styles.media}
      data-project-media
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
          <Monitor
            size={12}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          Project Preview
        </span>

        <span className={styles.browserIndex}>
          YA.
        </span>
      </div>

      <div className={styles.imageFrame}>
        {!imageFailed ? (
          <div
            className={styles.imageInner}
            data-project-image-inner
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={priority}
              sizes="(max-width: 767px) 100vw, (max-width: 1200px) 90vw, 1200px"
              className={styles.image}
              onError={() =>
                setFailedSource(image.src)
              }
            />
          </div>
        ) : (
          <div className={styles.fallback}>
            <ImageIcon
              size={32}
              strokeWidth={1.2}
              aria-hidden="true"
            />

            <span>{title}</span>

            <small>
              Project image coming soon
            </small>
          </div>
        )}

        {image.temporary && (
          <span className={styles.referenceLabel}>
            Reference visual
          </span>
        )}
      </div>
    </div>
  );
}
