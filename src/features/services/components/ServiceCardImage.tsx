"use client";

import { useState } from "react";
import Image from "next/image";
import { Layers3 } from "lucide-react";

import type { ServiceItem } from "@/types/services";

import styles from "./service-card.module.css";

interface ServiceCardImageProps {
  service: ServiceItem;
}

export default function ServiceCardImage({
  service,
}: ServiceCardImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={styles.imageArea}
      data-service-image
    >
      <div
        className={styles.imageInner}
        data-service-image-inner
      >
        {!failed ? (
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(max-width: 767px) 90vw, (max-width: 1023px) 55vw, 760px"
            className={styles.image}
            loading="lazy"
            quality={75}
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className={styles.imageFallback}
            role="img"
            aria-label={`${service.title} visual placeholder`}
          >
            <Layers3
              size={44}
              strokeWidth={1}
              aria-hidden="true"
            />

            <span className={styles.fallbackLogo}>
              YA<span>.</span>
            </span>

            <span className={styles.fallbackText}>
              {service.title}
            </span>
          </div>
        )}
      </div>

      <div
        className={styles.imageOverlay}
        aria-hidden="true"
      />

      <div className={styles.imageTop}>
        <span className={styles.imageLabel}>
          YA. / DIGITAL SOLUTIONS
        </span>

        <span className={styles.imageCorner}>
          +
        </span>
      </div>

      <div className={styles.imageBottom}>
        <span className={styles.imageCategory}>
          {service.category}
        </span>

        {service.image.temporary && (
          <span className={styles.previewLabel}>
            Reference visual
          </span>
        )}
      </div>
    </div>
  );
}

