import Image from "next/image";

import {
  Store,
  Code2,
  Monitor,
  Gauge,
  Smartphone,
} from "lucide-react";

import type {
  ServicePageItem,
} from "@/types/services-page";

import styles from "../services-page.module.css";

const icons = {
  store: Store,
  code: Code2,
  monitor: Monitor,
  performance: Gauge,
  responsive: Smartphone,
};

export default function ServiceArtwork({
  service,
}: {
  service: ServicePageItem;
}) {
  const Icon = icons[service.icon];

  return (
    <figure className={styles.artwork}>
      <div className={styles.artworkStage}>
        {service.image.src ? (
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(max-width: 1023px) 90vw, 580px"
            quality={75}
            className={styles.artworkImage}
          />
        ) : (
          <div
            className={styles.artworkFallback}
            aria-hidden="true"
          >
            <Icon
              size={100}
              strokeWidth={1}
            />
          </div>
        )}

        <div
          className={styles.artworkOverlay}
          aria-hidden="true"
        />

        <div className={styles.artworkTop}>
          <span className={styles.artworkBrand}>
            YA.
          </span>

          <span className={styles.artworkNumber}>
            / {service.number}
          </span>
        </div>

        <div className={styles.artworkLabel}>
          <Icon
            size={23}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <div>
            <span>{service.category}</span>
            <strong>{service.shortTitle}</strong>
          </div>
        </div>
      </div>

      {service.image.src &&
        service.image.illustrative && (
          <figcaption className={styles.imageCaption}>
            Illustrative service imagery.
          </figcaption>
        )}
    </figure>
  );
}
