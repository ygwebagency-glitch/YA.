import type { AboutTechnology } from "@/types/about";

import AboutTechnologyIcon from "./AboutTechnologyIcon";

import baseStyles from "../about.module.css";
import styles from "./about-capabilities.module.css";

interface AboutToolkitProps {
  technologies: AboutTechnology[];
}

export default function AboutToolkit({
  technologies,
}: AboutToolkitProps) {
  if (!technologies.length) {
    return null;
  }

  return (
    <article
      className={`${baseStyles.card} ${styles.toolkit}`}
      data-about-reveal
    >
      <div
        className={styles.toolkitGlow}
        aria-hidden="true"
      />

      <header className={styles.toolkitHeader}>
        <div>
          <span className={styles.groupEyebrow}>
            The technology behind my work
          </span>

          <h3 className={styles.toolkitTitle}>
            My development toolkit.
          </h3>
        </div>

        <span
          className={styles.toolkitCount}
          aria-hidden="true"
        >
          {String(technologies.length).padStart(2, "0")}
          <span> / TOOLS</span>
        </span>
      </header>

      <ul
        className={styles.technologyGrid}
        aria-label="Development technologies"
      >
        {technologies.map((technology) => (
          <li
            key={technology.id}
            className={styles.technologyCard}
          >
            <div className={styles.technologyIcon}>
              <AboutTechnologyIcon
                id={technology.id}
                name={technology.name}
              />
            </div>

            <div className={styles.technologyText}>
              <span className={styles.technologyName}>
                {technology.name}
              </span>

              <span className={styles.technologyCategory}>
                {technology.category}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}
