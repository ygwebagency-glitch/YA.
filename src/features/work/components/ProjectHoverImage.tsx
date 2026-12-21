"use client";

import Image from "next/image";
import { useState } from "react";

import {
  ImageIcon,
} from "lucide-react";

import type {
  ProjectItem,
} from "@/types/projects";

import styles from "./project-hover-preview.module.css";

interface ProjectHoverImageProps {
  project: ProjectItem;
}

export default function ProjectHoverImage({
  project,
}: ProjectHoverImageProps) {
  const [failedSource, setFailedSource] =
    useState<string | null>(null);

  const image = project.preview;

  return (
    <div className={styles.imageFrame}>
      {failedSource !== image.src ? (
        <Image
          src={image.src}
          alt=""
          fill
          sizes="320px"
          draggable={false}
          className={styles.image}
          onError={() =>
            setFailedSource(image.src)
          }
        />
      ) : (
        <div className={styles.imageFallback}>
          <ImageIcon
            size={26}
            strokeWidth={1.3}
          />

          <span>{project.title}</span>
        </div>
      )}

      {image.temporary && (
        <span className={styles.referenceLabel}>
          Reference visual
        </span>
      )}
    </div>
  );
}
