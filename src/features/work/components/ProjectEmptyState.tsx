import {
  FolderOpen,
  ArrowLeft,
} from "lucide-react";

import styles from "./project-list.module.css";

interface ProjectEmptyStateProps {
  onReset?: () => void;
}

export default function ProjectEmptyState({
  onReset,
}: ProjectEmptyStateProps) {
  return (
    <div
      className={styles.emptyState}
      role="status"
    >
      <span
        className={styles.emptyIcon}
        aria-hidden="true"
      >
        <FolderOpen
          size={30}
          strokeWidth={1.3}
        />
      </span>

      <h3 className={styles.emptyTitle}>
        No projects found
      </h3>

      <p className={styles.emptyDescription}>
        Explore another category to discover
        more projects.
      </p>

      {onReset && (
        <button
          type="button"
          className={styles.emptyAction}
          onClick={onReset}
        >
          <ArrowLeft
            size={15}
            strokeWidth={1.7}
            aria-hidden="true"
          />

          View All Projects
        </button>
      )}
    </div>
  );
}
