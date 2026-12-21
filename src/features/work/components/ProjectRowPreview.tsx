import Link from "next/link";

import {
  ArrowUpRight,
} from "lucide-react";

import type {
  ProjectItem,
} from "@/types/projects";

import ProjectMedia from "./ProjectMedia";

import styles from "./project-list.module.css";

interface ProjectRowPreviewProps {
  project: ProjectItem;
  id: string;
  expanded: boolean;
}

export default function ProjectRowPreview({
  project,
  id,
  expanded,
}: ProjectRowPreviewProps) {
  return (
    <div
      id={id}
      className={styles.expandablePreview}
      data-expanded={expanded}
      hidden={!expanded}
    >
      {expanded && (
        <div className={styles.previewContent}>
          <div className={styles.previewImage}>
            <ProjectMedia
              image={project.preview}
              title={project.title}
            />
          </div>

          <div className={styles.previewDetails}>
            <span className={styles.previewCategory}>
              {project.categoryLabel}
            </span>

            <h4 className={styles.previewTitle}>
              {project.subtitle}
            </h4>

            <p className={styles.previewDescription}>
              {project.description}
            </p>

            <ul
              className={styles.previewTechnologies}
              aria-label="Project technologies"
            >
              {project.technologies.map(
                (technology) => (
                  <li key={technology}>
                    {technology}
                  </li>
                )
              )}
            </ul>

            <Link
              href={project.href}
              className={styles.previewLink}
              data-cursor="hover"
            >
              Explore Case Study

              <ArrowUpRight
                size={16}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
