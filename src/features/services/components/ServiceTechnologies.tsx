import styles from "./service-card.module.css";

interface ServiceTechnologiesProps {
  technologies: string[];
}

export default function ServiceTechnologies({
  technologies,
}: ServiceTechnologiesProps) {
  if (technologies.length === 0) {
    return null;
  }

  return (
    <div className={styles.technologies}>
      <span className={styles.groupLabel}>
        TECHNOLOGIES & TOOLS
      </span>

      <ul className={styles.technologyList}>
        {technologies.map((technology, index) => (
          <li
            key={`${technology}-${index}`}
            className={styles.technologyBadge}
          >
            <span
              className={styles.technologyDot}
              aria-hidden="true"
            />

            {technology}
          </li>
        ))}
      </ul>
    </div>
  );
}
