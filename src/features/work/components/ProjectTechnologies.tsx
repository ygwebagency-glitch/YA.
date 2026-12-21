import styles from "./featured-project.module.css";

interface ProjectTechnologiesProps {
  technologies: string[];
}

export default function ProjectTechnologies({
  technologies,
}: ProjectTechnologiesProps) {
  if (technologies.length === 0) {
    return null;
  }

  return (
    <ul
      className={styles.technologies}
      aria-label="Project technologies"
    >
      {Array.from(new Set(technologies)).map(
        (technology) => (
          <li
            key={technology}
            className={styles.technologyBadge}
          >
            {technology}
          </li>
        )
      )}
    </ul>
  );
}
