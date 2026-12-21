"use client";

import Link from "next/link";
import { useId } from "react";

import {
  ArrowUpRight,
  Plus,
  Minus,
} from "lucide-react";

import type {
  ProjectItem,
} from "@/types/projects";

import ProjectRowPreview from "./ProjectRowPreview";

import styles from "./project-list.module.css";

interface ProjectListItemProps {
  project: ProjectItem;
  expanded: boolean;
  hovered: boolean;
  onToggle: (id: string) => void;
  onHover: (id: string | null) => void;
}

export default function ProjectListItem({
  project,
  expanded,
  hovered,
  onToggle,
  onHover,
}: ProjectListItemProps) {
  const previewId = useId();

  const statusLabel = {
    concept: "Concept",
    "in-progress": "In Progress",
    completed: "Completed",
  }[project.status];

  return (
    <li
      className={styles.listItem}
      data-project-row
      data-project-id={project.id}
      data-hovered={hovered}
      data-expanded={expanded}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onHover(project.id);
        }
      }}
      onPointerLeave={() => onHover(null)}
    >
      <div className={styles.row}>
        <Link
          href={project.href}
          className={styles.desktopLink}
          data-project-hover-target
          data-cursor="project"
          onBlur={() => onHover(null)}
        >
          <span className={styles.projectNumber}>
            {project.number}
          </span>

          <div className={styles.projectIdentity}>
            <h3 className={styles.projectTitle}>
              {project.title}
            </h3>

            <span className={styles.projectSubtitle}>
              {project.subtitle}
            </span>
          </div>

          <div className={styles.projectMeta}>
            <span className={styles.projectCategory}>
              {project.categoryLabel}
            </span>

            <span className={styles.projectStatus}>
              {statusLabel}
            </span>
          </div>

          <span
            className={styles.arrowButton}
            aria-hidden="true"
          >
            <ArrowUpRight
              size={22}
              strokeWidth={1.5}
            />
          </span>
        </Link>

        <button
          type="button"
          className={styles.mobileButton}
          aria-expanded={expanded}
          aria-controls={previewId}
          onClick={() => onToggle(project.id)}
        >
          <span className={styles.projectNumber}>
            {project.number}
          </span>

          <span className={styles.projectIdentity}>
            <span className={styles.projectTitle}>
              {project.title}
            </span>

            <span className={styles.projectSubtitle}>
              {project.categoryLabel}
            </span>
          </span>

          <span
            className={styles.arrowButton}
            aria-hidden="true"
          >
            {expanded ? (
              <Minus
                size={20}
                strokeWidth={1.6}
              />
            ) : (
              <Plus
                size={20}
                strokeWidth={1.6}
              />
            )}
          </span>
        </button>
      </div>

      <ProjectRowPreview
        project={project}
        id={previewId}
        expanded={expanded}
      />
    </li>
  );
}

