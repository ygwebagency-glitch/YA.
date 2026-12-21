import {
  Briefcase,
  Activity,
  CheckCircle,
  Clock,
} from "lucide-react";

import type {
  ProjectSnapshot,
} from "@/types/backend/projects";

import styles from "../projects.module.css";

export function ProjectStats({
  snapshot,
}: {
  snapshot: ProjectSnapshot;
}) {
  const metrics = [
    {
      label: "Total projects",
      value: snapshot.totalProjects,
      Icon: Briefcase,
    },
    {
      label: "In progress",
      value: snapshot.activeProjects,
      Icon: Activity,
    },
    {
      label: "Completed projects",
      value: snapshot.completedProjects,
      Icon: CheckCircle,
    },
    {
      label: "Overdue projects",
      value: snapshot.overdueProjects,
      Icon: Clock,
    },
  ];

  return (
    <div className={styles.stats}>
      {metrics.map(({ label, value, Icon }) => (
        <article
          className={styles.statCard}
          key={label}
        >
          <span className={styles.statIcon}>
            <Icon size={19} aria-hidden="true" />
          </span>

          <span className={styles.muted}>
            {label}
          </span>

          <strong className={styles.statValue}>
            {value === null
              ? "—"
              : value.toLocaleString("en-GB")}
          </strong>

          <small className={styles.muted}>
            {snapshot.available
              ? "Database records"
              : "Data unavailable"}
          </small>
        </article>
      ))}
    </div>
  );
}