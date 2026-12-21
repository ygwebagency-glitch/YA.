import type { ReactNode } from "react";

import type {
  ProjectItem,
} from "@/types/projects";

import ProjectMedia from "./ProjectMedia";
import BeforeAfterComparison from "./BeforeAfterComparison";
import ProjectTechnologies from "./ProjectTechnologies";
import ProjectCaseStudyLink from "./ProjectCaseStudyLink";

import styles from "./featured-project.module.css";

interface FeaturedProjectProps {
  project: ProjectItem;
  current?: number;
  total?: number;
  media?: ReactNode;
}

export default function FeaturedProject({
  project,
  current = 1,
  total = 1,
  media,
}: FeaturedProjectProps) {
  const statusLabel = {
    concept: "Project Concept",
    "in-progress": "In Progress",
    completed: "Completed Project",
  }[project.status];

  return (
    <article
      className={styles.featured}
      data-featured-project
      data-project-id={project.id}
      aria-labelledby={`featured-${project.id}`}
    >
      <div
        className={styles.topBar}
        data-work-reveal
      >
        <span className={styles.featuredLabel}>
          <span
            className={styles.statusDot}
            aria-hidden="true"
          />

          {project.number} / Featured Project
        </span>

        <span className={styles.statusLabel}>
          {statusLabel}
        </span>
      </div>

      <div
        className={styles.mediaArea}
        data-work-project-media
      >
        {media ?? (
          project.comparison?.enabled ? (
            <BeforeAfterComparison
              key={project.id}
              comparison={project.comparison}
              title={project.title}
            />
          ) : (
            <ProjectMedia
              key={project.id}
              image={project.cover}
              title={project.title}
            />
          )
        )}
      </div>

      <div
        className={styles.projectInformation}
        data-work-reveal
      >
        <div className={styles.projectMain}>
          <span className={styles.category}>
            {project.categoryLabel}
          </span>

          <h3
            id={`featured-${project.id}`}
            className={styles.projectTitle}
          >
            {project.title}
          </h3>

          <p className={styles.subtitle}>
            {project.subtitle}
          </p>

          <p className={styles.description}>
            {project.description}
          </p>

          <ProjectTechnologies
            technologies={project.technologies}
          />
        </div>

        {project.services.length > 0 && (
          <div className={styles.projectScope}>
            <span className={styles.scopeLabel}>
              Project Focus
            </span>

            <ul className={styles.scopeList}>
              {project.services.map((service) => (
                <li key={service}>
                  <span
                    className={styles.scopeDot}
                    aria-hidden="true"
                  />

                  {service}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <footer className={styles.projectFooter}>
        <ProjectCaseStudyLink
          href={project.href}
          title={project.title}
        />

        <span
          className={styles.projectCounter}
          aria-label={`Project ${current} of ${total}`}
        >
          <span>
            {String(current).padStart(2, "0")}
          </span>

          <span>/</span>

          <span>
            {String(total).padStart(2, "0")}
          </span>
        </span>
      </footer>
    </article>
  );
}

