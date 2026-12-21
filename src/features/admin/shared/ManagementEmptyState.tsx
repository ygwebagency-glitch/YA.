import type { ReactNode } from "react";
import { Inbox, Database, CircleAlert } from "lucide-react";

import styles from "./management.module.css";

export function ManagementEmptyState({
  title,
  description,
  kind = "empty",
  action,
}: {
  title: string;
  description: string;
  kind?: "empty" | "unavailable" | "error";
  action?: ReactNode;
}) {
  const Icon =
    kind === "unavailable"
      ? Database
      : kind === "error"
        ? CircleAlert
        : Inbox;

  return (
    <section className={styles.emptyState}>
      <div className={styles.emptyIcon}>
        <Icon size={30} strokeWidth={1.5} />
      </div>

      <h2>{title}</h2>

      <p>{description}</p>

      {action}
    </section>
  );
}