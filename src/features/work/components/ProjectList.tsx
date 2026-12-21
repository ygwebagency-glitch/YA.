"use client";

import {
  useEffect,
} from "react";

import type {
  ProjectItem,
} from "@/types/projects";

import {
  useProjectList,
} from "../hooks/useProjectList";

import ProjectListItem from "./ProjectListItem";
import ProjectEmptyState from "./ProjectEmptyState";
import ProjectHoverPreview from "./ProjectHoverPreview";

import styles from "./project-list.module.css";

interface ProjectListProps {
  projects: ProjectItem[];
  onReset?: () => void;
  onProjectHover?: (
    project: ProjectItem | null
  ) => void;
}

export default function ProjectList({
  projects,
  onReset,
  onProjectHover,
}: ProjectListProps) {
  const {
    expandedId,
    hoveredId,
    toggleProject,
    hoverProject,
  } = useProjectList();

  const hoveredProject =
    projects.find(
      (project) =>
        project.id === hoveredId
    ) ?? null;

  const handleHover = (
    id: string | null
  ) => {
    hoverProject(id);

    const project =
      projects.find(
        (item) => item.id === id
      ) ?? null;

    onProjectHover?.(project);
  };

  useEffect(() => {
    const clearHover = () => {
      hoverProject(null);
      onProjectHover?.(null);
    };

    const onKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        clearHover();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearHover();
      }
    };

    window.addEventListener(
      "scroll",
      clearHover,
      { passive: true }
    );

    window.addEventListener(
      "blur",
      clearHover
    );

    window.addEventListener(
      "resize",
      clearHover
    );

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    document.addEventListener(
      "visibilitychange",
      onVisibilityChange
    );

    return () => {
      window.removeEventListener(
        "scroll",
        clearHover
      );

      window.removeEventListener(
        "blur",
        clearHover
      );

      window.removeEventListener(
        "resize",
        clearHover
      );

      window.removeEventListener(
        "keydown",
        onKeyDown
      );

      document.removeEventListener(
        "visibilitychange",
        onVisibilityChange
      );
    };
  }, [hoverProject, onProjectHover]);

  return (
    <div
      className={styles.projectList}
      data-work-project-list
      onPointerLeave={() =>
        handleHover(null)
      }
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") {
          return;
        }

        const target = event.target;

        if (!(target instanceof Element)) {
          return;
        }

        const row = target.closest<HTMLElement>(
          "[data-project-row]"
        );

        const id =
          row?.dataset.projectId ?? null;

        if (id !== hoveredId) {
          handleHover(id);
        }
      }}
    >
      <div
        className={styles.listHeader}
        data-work-reveal
      >
        <span className={styles.listLabel}>
          <span
            className={styles.labelDot}
            aria-hidden="true"
          />

          Project Index
        </span>

        <span className={styles.listCount}>
          {String(projects.length).padStart(2, "0")}
          {" "}
          {projects.length === 1
            ? "Project"
            : "Projects"}
        </span>
      </div>

      {projects.length > 0 ? (
        <ul
          className={styles.list}
          aria-label="Selected projects"
        >
          {projects.map((project) => (
            <ProjectListItem
              key={project.id}
              project={project}
              expanded={expandedId === project.id}
              hovered={hoveredId === project.id}
              onToggle={toggleProject}
              onHover={handleHover}
            />
          ))}
        </ul>
      ) : (
        <ProjectEmptyState
          onReset={onReset}
        />
      )}

      <div className={styles.listFooter}>
        <span>
          Design. Development. Experience.
        </span>

        <span>YA. / WORK</span>
      </div>

      <ProjectHoverPreview
        project={hoveredProject}
      />
    </div>
  );
}
