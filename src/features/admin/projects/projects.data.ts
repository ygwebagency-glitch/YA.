import type {
  ProjectFilter,
  ProjectSnapshot,
  ProjectStatus,
} from "@/types/backend/projects";

export const projectStatusLabels:
  Record<ProjectStatus, string> = {
    PROPOSED: "Proposed",
    APPROVED: "Approved",
    IN_PROGRESS: "In progress",
    ON_HOLD: "On hold",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled",
  };

export const projectFilters: readonly {
  value: ProjectFilter;
  label: string;
}[] = [
  { value: "all", label: "All projects" },
  { value: "PROPOSED", label: "Proposed" },
  { value: "APPROVED", label: "Approved" },
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "ON_HOLD", label: "On hold" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

export function getUnavailableProjects():
  ProjectSnapshot {
  return {
    available: false,
    projects: [],
    totalProjects: null,
    activeProjects: null,
    completedProjects: null,
    overdueProjects: null,
    lastSyncedAt: null,
  };
}