import Image from "next/image";

import type { AboutImage } from "@/types/about";

import baseStyles from "../about.module.css";
import styles from "./about-introduction.module.css";

interface AboutWorkspaceProps {
  image: AboutImage;
}

export default function AboutWorkspace({
  image,
}: AboutWorkspaceProps) {
  return (
    <figure
      className={`${baseStyles.card} ${styles.workspace}`}
      data-about-reveal
    >
      <div data-about-image-reveal>
<Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 767px) 90vw, (max-width: 1023px) 55vw, 800px"
        className={styles.workspaceImage}
        loading="lazy"
      />
</div>

      <div
        className={styles.workspaceOverlay}
        aria-hidden="true"
      />

      <div
        className={styles.workspaceIndex}
        aria-hidden="true"
      >
        <span>02 / THE WORKSPACE</span>
        <span>YA.</span>
      </div>

      <figcaption className={styles.workspaceCaption}>
        <span className={styles.workspaceEyebrow}>
          Design meets development
        </span>

        <span className={styles.workspaceTitle}>
          Thoughtful digital experiences.
        </span>
      </figcaption>
    </figure>
  );
}

