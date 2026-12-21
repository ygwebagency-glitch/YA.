import "server-only";

import type {
  ProjectStatus,
} from "@/types/backend/projects";

const transitions: Record<
  ProjectStatus,
  readonly ProjectStatus[]
> = {
  PROPOSED: ["APPROVED", "CANCELLED"],
  APPROVED: ["IN_PROGRESS", "ON_HOLD", "CANCELLED"],
  IN_PROGRESS: ["ON_HOLD", "COMPLETED", "CANCELLED"],
  ON_HOLD: ["IN_PROGRESS", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
};

export function canTransitionProject(
  current: ProjectStatus,
  next: ProjectStatus
): boolean {
  return current === next ||
    transitions[current].includes(next);
}

export function canEditProjectProgress(
  status: ProjectStatus
): boolean {
  return status === "IN_PROGRESS";
}