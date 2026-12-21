export type ProjectStatus =
  | "PROPOSED"
  | "APPROVED"
  | "IN_PROGRESS"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

export type ProjectFilter =
  | "all"
  | ProjectStatus;

export interface ProjectRecord {
  id: string;
  title: string;
  description: string | null;
  status: ProjectStatus;
  progress: number;
  budget: string | null;
  currency: string;
  startsAt: string | null;
  deadline: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  client: {
    id: string;
    name: string;
    email: string;
  } | null;
}

export interface ProjectSnapshot {
  available: boolean;
  projects: readonly ProjectRecord[];
  totalProjects: number | null;
  activeProjects: number | null;
  completedProjects: number | null;
  overdueProjects: number | null;
  lastSyncedAt: string | null;
}