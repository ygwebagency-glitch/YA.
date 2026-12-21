"use client";

import {
  useCallback,
  useMemo,
  useState,
} from "react";

import type {
  ProjectCategory,
  ProjectItem,
} from "@/types/projects";

export type WorkFilterId =
  | "all"
  | ProjectCategory;

export function useWorkFilters(
  projects: ProjectItem[]
) {
  const [activeFilter, setActiveFilter] =
    useState<WorkFilterId>("all");

  const enabledProjects = useMemo(
    () =>
      projects
        .filter((project) => project.enabled)
        .sort((a, b) => a.order - b.order),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") {
      return enabledProjects;
    }

    return enabledProjects.filter(
      (project) =>
        project.category === activeFilter
    );
  }, [enabledProjects, activeFilter]);

  const counts = useMemo<
    Record<WorkFilterId, number>
  >(() => {
    const result: Record<
      WorkFilterId,
      number
    > = {
      all: enabledProjects.length,
      shopify: 0,
      ebay: 0,
    };

    enabledProjects.forEach((project) => {
      if (project.category !== "archived-legacy") {
        result[project.category] += 1;
      }
    });

    return result;
  }, [enabledProjects]);

  const featuredProject =
    filteredProjects.find(
      (project) => project.featured
    ) ?? filteredProjects[0] ?? null;

  const selectFilter = useCallback(
    (filter: WorkFilterId) => {
      setActiveFilter(filter);
    },
    []
  );

  return {
    activeFilter,
    selectFilter,
    filteredProjects,
    featuredProject,
    counts,
    total: filteredProjects.length,
  };
}
