"use client";

import { useState } from "react";
import Image from "next/image";

import {
  PanelsTopLeft,
} from "lucide-react";

import type {
  ProjectImage,
} from "@/types/projects";

import styles from "../case-study.module.css";

export default function CaseStudyImage({
  image,
  hero = false,
}: {
  image: ProjectImage;
  hero?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={styles.figure}>
      <div
        className={styles.imageFrame}
        data-hero={hero}
      >
        {!failed && image.src ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            quality={75}
            sizes={
              hero
                ? "(max-width: 767px) 92vw, 1200px"
                : "(max-width: 767px) 92vw, 600px"
            }
            className={styles.image}
            onError={() => setFailed(true)}
          />
        ) : (
          <div className={styles.imageFallback}>
            <PanelsTopLeft
              size={48}
              strokeWidth={1}
              aria-hidden="true"
            />
            <span>Project image unavailable</span>
          </div>
        )}
      </div>

      <figcaption>
        {image.temporary
          ? "Illustrative reference imagery - not a verified project screenshot."
          : image.alt}
      </figcaption>
    </figure>
  );
}