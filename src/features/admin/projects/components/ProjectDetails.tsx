import {
  FolderKanban,
  CalendarDays,
  Wallet,
  UserRound,
} from "lucide-react";

import type {
  ProjectRecord,
} from "@/types/backend/projects";

import {
  projectStatusLabels,
} from "../projects.data";

import {
  formatProjectDate,
  formatProjectBudget,
} from "../projects.utils";

import styles from "../projects.module.css";

export function ProjectDetails({
  project,
}: {
  project: ProjectRecord | null;
}) {
  return (
    <aside className={styles.panel}>
      <div className={styles.panelHeader}>
        <h2>Project details</h2>
        <p>Project information and lifecycle.</p>
      </div>

      {!project ? (
        <div className={styles.empty}>
          <FolderKanban
            size={34}
            aria-hidden="true"
          />

          <h3>No project selected</h3>

          <p>
            Select an available project to view
            its progress and details.
          </p>
        </div>
      ) : (
        <div className={styles.details}>
          <span
            className={styles.status}
            data-status={project.status}
          >
            {projectStatusLabels[project.status]}
          </span>

          <h3>{project.title}</h3>

          <p className={styles.description}>
            {project.description ||
              "No description provided."}
          </p>

          <div className={styles.detailRow}>
            <UserRound size={17} aria-hidden="true" />
            {project.client?.name ?? "Unassigned"}
          </div>

          <div className={styles.detailRow}>
            <Wallet size={17} aria-hidden="true" />
            {formatProjectBudget(
              project.budget,
              project.currency
            )}
          </div>

          <div className={styles.detailRow}>
            <CalendarDays
              size={17}
              aria-hidden="true"
            />
            Start: {formatProjectDate(project.startsAt)}
          </div>

          <div className={styles.detailRow}>
            <CalendarDays
              size={17}
              aria-hidden="true"
            />
            Deadline: {formatProjectDate(project.deadline)}
          </div>

          <div className={styles.progressLabel}>
            <span>Progress</span>
            <strong>{project.progress}%</strong>
          </div>

          <progress
            className={styles.progress}
            value={project.progress}
            max={100}
            aria-label="Selected project progress"
          />

          {project.completedAt && (
            <p className={styles.muted}>
              Completed: {
                formatProjectDate(project.completedAt)
              }
            </p>
          )}
        </div>
      )}
    </aside>
  );
}