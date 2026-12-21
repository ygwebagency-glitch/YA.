import type { HeroContentData } from "@/types/hero";

import HeroAvailability from "./HeroAvailability";
import HeroActions from "./HeroActions";

import styles from "./hero.module.css";

interface HeroContentProps {
  content: HeroContentData;
}

export default function HeroContent({
  content,
}: HeroContentProps) {
  return (
    <div className={styles.content}>
      <HeroAvailability
        label={content.availability.label}
        active={content.availability.active}
      />

      <h1
        id="hero-heading"
        className={styles.headline}
        data-hero-headline
      >
        <span className={styles.headlineLine}>
          {content.headline.firstLine}
        </span>

        <span className={styles.headlineLine}>
          {content.headline.secondLine}{" "}

          <span className={styles.headlineAccent}>
            {content.headline.accent}
          </span>
        </span>
      </h1>

      <p
        className={styles.description}
        data-hero-reveal
      >
        {content.description}
      </p>

      <HeroActions
        primary={content.primaryAction}
        secondary={content.secondaryAction}
      />
    </div>
  );
}