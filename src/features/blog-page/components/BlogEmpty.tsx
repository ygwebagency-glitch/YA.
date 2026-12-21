import {
  SearchX,
  BookOpen,
} from "lucide-react";

import styles from "../blog-page.module.css";

export default function BlogEmpty({
  filtered,
  onReset,
}: {
  filtered: boolean;
  onReset: () => void;
}) {
  const Icon = filtered ? SearchX : BookOpen;

  return (
    <div className={styles.empty}>
      <Icon
        size={46}
        strokeWidth={1.2}
        aria-hidden="true"
      />

      <h3>
        {filtered
          ? "No matching articles."
          : "New insights are in preparation."}
      </h3>

      <p>
        {filtered
          ? "Try a different search term or category."
          : "Articles will appear here once they are completed and approved for publication."}
      </p>

      {filtered && (
        <button
          type="button"
          className={styles.primaryButton}
          onClick={onReset}
        >
          Reset Filters
        </button>
      )}
    </div>
  );
}