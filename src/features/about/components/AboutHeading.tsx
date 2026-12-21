import type { AboutContentData } from "@/types/about";

import styles from "../about.module.css";

interface AboutHeadingProps {
  eyebrow: string;
  heading: AboutContentData["heading"];
}

export default function AboutHeading({
  eyebrow,
  heading,
}: AboutHeadingProps) {
  return (
    <header
      className={styles.sectionHeading}
      data-about-reveal
    >
      <div className={styles.eyebrow}>
        <span
          className={styles.eyebrowDot}
          aria-hidden="true"
        />

        <span>{eyebrow}</span>
      </div>

      <h2
        id="about-heading"
        className={styles.heading}
      >
        <span className={styles.headingLine}>
          {heading.firstLine}
        </span>

        <span className={styles.headingAccent}>
          {heading.accent}
        </span>
      </h2>
    </header>
  );
}
