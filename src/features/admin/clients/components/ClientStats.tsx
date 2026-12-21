import {
  Users,
  UserCheck,
  Target,
  Archive,
} from "lucide-react";

import type {
  ClientSnapshot,
} from "@/types/backend/clients";

import styles from "../clients.module.css";

export function ClientStats({
  snapshot,
}: {
  snapshot: ClientSnapshot;
}) {
  const metrics = [
    {
      label: "Total clients",
      value: snapshot.totalClients,
      Icon: Users,
    },
    {
      label: "Active clients",
      value: snapshot.activeClients,
      Icon: UserCheck,
    },
    {
      label: "Potential leads",
      value: snapshot.leads,
      Icon: Target,
    },
    {
      label: "Archived clients",
      value: snapshot.archivedClients,
      Icon: Archive,
    },
  ];

  return (
    <div className={styles.stats}>
      {metrics.map(({ label, value, Icon }) => (
        <article
          key={label}
          className={styles.statCard}
        >
          <div className={styles.statIcon}>
            <Icon size={19} aria-hidden="true" />
          </div>

          <span className={styles.statLabel}>
            {label}
          </span>

          <strong className={styles.statValue}>
            {value === null
              ? "—"
              : value.toLocaleString("en-GB")}
          </strong>

          <span className={styles.statSource}>
            {snapshot.available
              ? "Database records"
              : "Data unavailable"}
          </span>
        </article>
      ))}
    </div>
  );
}