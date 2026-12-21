import Image from "next/image";

import type { AboutContentData } from "@/types/about";

import AboutRotatingBadge from "./AboutRotatingBadge";

import baseStyles from "../about.module.css";
import styles from "./about-portrait.module.css";

interface AboutPortraitProps {
  content: AboutContentData;
}

export default function AboutPortrait({
  content,
}: AboutPortraitProps) {
  const { name, role, images, availability } = content;

  return (
    <article
      className={`${baseStyles.card} ${styles.portraitCard}`}
      data-about-reveal
    >
      <div className={styles.imageArea}>
        <div data-about-image-reveal>
<Image
          src={images.portrait.src}
          alt={images.portrait.alt}
          fill
          sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 400px"
          className={styles.portraitImage}
          quality={90}
          loading="lazy"
        />
</div>

        <div
          className={styles.imageGradient}
          aria-hidden="true"
        />

        <div className={styles.imageHeader}>
          <span className={styles.imageIndex}>
            01 / THE DEVELOPER
          </span>

          <span
            className={styles.cornerMark}
            aria-hidden="true"
          >
            +
          </span>
        </div>

        {images.portrait.temporary && (
          <span className={styles.temporaryLabel}>
            Preview image
          </span>
        )}

        <div className={styles.badgePosition}>
          <AboutRotatingBadge />
        </div>
      </div>

      <div className={styles.identity}>
        <h3 className={styles.name}>
          {name}
        </h3>

        <p className={styles.role}>
          {role}
        </p>

        <div className={styles.identityDivider} />

        <div
          className={styles.availability}
          data-active={availability.active}
        >
          <span
            className={styles.availabilityDot}
            aria-hidden="true"
          />

          <span>{availability.label}</span>
        </div>
      </div>
    </article>
  );
}


