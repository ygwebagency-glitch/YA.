import type { ReactNode } from "react";

import styles from "./management.module.css";

export function ModuleHeader({
  eyebrow = "YA. STUDIO / MANAGEMENT",
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>
          {eyebrow}
        </p>

        <h1>{title}</h1>

        <p className={styles.description}>
          {description}
        </p>
      </div>

      {actions && (
        <div className={styles.actions}>
          {actions}
        </div>
      )}
    </header>
  );
}