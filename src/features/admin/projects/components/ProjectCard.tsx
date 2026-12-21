import {
  CalendarDays,
  Wallet,
  UserRound,
  ArrowUpRight,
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

export function ProjectCard({
  project,
  selected,
  onSelect,
}: {
  project: ProjectRecord;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={
        selected
          ? styles.projectCardActive
          : styles.projectCard
      }
      onClick={() => onSelect(project.id)}
    >
      <span className={styles.cardTop}>
        <span
          className={styles.status}
          data-status={project.status}
        >
          {projectStatusLabels[project.status]}
        </span>

        <ArrowUpRight
          size={17}
          aria-hidden="true"
        />
      </span>

      <strong className={styles.projectTitle}>
        {project.title}
      </strong>

      <span className={styles.detailRow}>
        <UserRound size={15} aria-hidden="true" />
        {project.client?.name ?? "Unassigned client"}
      </span>

      <span className={styles.detailRow}>
        <Wallet size={15} aria-hidden="true" />
        {formatProjectBudget(
          project.budget,
          project.currency
        )}
      </span>

      <span className={styles.detailRow}>
        <CalendarDays size={15} aria-hidden="true" />
        {formatProjectDate(project.deadline)}
      </span>

      <span className={styles.progressLabel}>
        <span>Project progress</span>
        <strong>{project.progress}%</strong>
      </span>

      <progress
        className={styles.progress}
        value={project.progress}
        max={100}
        aria-label={`${project.title} progress`}
      />
    </button>
  );
}