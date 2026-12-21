"use client";

import {
  useState,
  useSyncExternalStore,
} from "react";

import { createPortal } from "react-dom";
import { ArrowUpRight } from "lucide-react";

import type { ProjectItem } from "@/types/projects";

import {
  useProjectHoverPreview,
} from "../hooks/useProjectHoverPreview";

import ProjectHoverImage from "./ProjectHoverImage";

import styles from "./project-hover-preview.module.css";

interface ProjectHoverPreviewProps {
  project: ProjectItem | null;
}

const subscribe = () => () => {};

const getClientSnapshot = () => document.body;

const getServerSnapshot = () => null;

function FloatingPreview({
  project,
}: ProjectHoverPreviewProps) {
  const [lastProject, setLastProject] =
    useState<ProjectItem | null>(project);

  if (
    project &&
    project !== lastProject
  ) {
    setLastProject(project);
  }

  const displayedProject =
    project ?? lastProject;

  const {
    previewRef,
    enabled,
  } = useProjectHoverPreview(
    Boolean(project)
  );

  return (
    <div
      ref={previewRef}
      className={styles.preview}
      data-project-hover-preview
      aria-hidden="true"
    >
      {enabled && displayedProject && (
        <div
          key={displayedProject.id}
          className={styles.previewContent}
        >
          <ProjectHoverImage
            project={displayedProject}
          />

          <div className={styles.information}>
            <div className={styles.identity}>
              <span className={styles.category}>
                {displayedProject.categoryLabel}
              </span>

              <span className={styles.title}>
                {displayedProject.title}
              </span>
            </div>

            <span className={styles.arrow}>
              <ArrowUpRight
                size={17}
                strokeWidth={1.6}
              />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectHoverPreview({
  project,
}: ProjectHoverPreviewProps) {
  const portalTarget = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!portalTarget) {
    return null;
  }

  return createPortal(
    <FloatingPreview project={project} />,
    portalTarget
  );
}
