"use client";

import { useState } from "react";

import type { ProjectItem } from "@/types/projects";

import { workContent } from "@/content/projects";

import { useWorkFilters } from "../hooks/useWorkFilters";

import WorkHeading from "./WorkHeading";
import WorkFilters from "./WorkFilters";
import FeaturedProject from "./FeaturedProject";
import ProjectList from "./ProjectList";
import ProjectHoverPreview from "./ProjectHoverPreview";
import WorkMotion from "./WorkMotion";
import BeforeAfterComparison from "./BeforeAfterComparison";

import WorkDiscovery from "./WorkDiscovery";

import styles from "../work.module.css";
import layout from "./work-explorer.module.css";

export default function WorkExplorer() {
  const {
    activeFilter,
    selectFilter,
    filteredProjects,
    featuredProject,
    counts,
    total,
  } = useWorkFilters(workContent.projects);

  const [hoveredProject, setHoveredProject] =
    useState<ProjectItem | null>(null);

  function handleProjectHover(
    project: ProjectItem | string | null
  ) {
    if (typeof project === "string") {
      setHoveredProject(
        filteredProjects.find(
          (item) => item.id === project
        ) ?? null
      );
      return;
    }

    setHoveredProject(project);
  }

  function clearProjectHover() {
    setHoveredProject(null);
  }

  const visibleHoverProject =
    hoveredProject &&
    filteredProjects.some(
      (item) => item.id === hoveredProject.id
    )
      ? hoveredProject
      : null;

  return (
    <WorkMotion
      className={styles.work}
      animationKey={activeFilter}
    >
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <WorkHeading
          eyebrow={workContent.eyebrow}
          heading={workContent.heading}
          description={workContent.description}
          action={workContent.action}
        />

        <WorkFilters
          filters={workContent.filters}
          activeFilter={activeFilter}
          counts={counts}
          total={total}
          onSelect={(filter) => {
            clearProjectHover();
            selectFilter(filter);
          }}
        />

        <div
          className={layout.results}
          data-work-results
        >
          {featuredProject ? (
            <>
              <FeaturedProject
                key={featuredProject.id}
                project={featuredProject}
                current={
                  filteredProjects.findIndex(
                    (item) =>
                      item.id === featuredProject.id
                  ) + 1
                }
                total={filteredProjects.length}
                media={
                  featuredProject.comparison?.enabled ? (
                    <BeforeAfterComparison
                      comparison={featuredProject.comparison}
          title={featuredProject.title}
                    />
                  ) : undefined
                }
              />

              <div className={layout.projectIndex}>
                <div
                  className={layout.indexHeading}
                  data-work-reveal
                >
                  <h3>Project Index</h3>

                  <span>
                    {String(
                      filteredProjects.length
                    ).padStart(2, "0")} / PROJECTS
                  </span>
                </div>

                <ProjectList
                  projects={filteredProjects}
          onProjectHover={handleProjectHover}
                />
              </div>
            </>
          ) : (
            <div
              className={layout.empty}
              role="status"
            >
              <h3>No projects in this category</h3>

              <p>
                Explore another category to view
                available portfolio projects.
              </p>

              <button
                type="button"
                onClick={() => selectFilter("all")}
              >
                View all projects
              </button>
            </div>
          )}
        </div>

        <WorkDiscovery />
      </div>

      <ProjectHoverPreview
        project={visibleHoverProject}
      />
    </WorkMotion>
  );
}
