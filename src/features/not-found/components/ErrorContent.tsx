import Link from "next/link";

import {
  ArrowLeft,
  Search,
} from "lucide-react";

import {
  notFoundContent,
} from "@/content/not-found";

import styles from "../not-found.module.css";

export default function ErrorContent() {
  return (
    <div className={styles.errorContent}>
      <span className={styles.eyebrow}>
        {notFoundContent.eyebrow}
      </span>

      <h1 id="not-found-title">
        {notFoundContent.title}
      </h1>

      <p>{notFoundContent.description}</p>

      <div className={styles.actions}>
        <Link
          href="/"
          className={styles.primaryButton}
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
          />

          {notFoundContent.primaryAction}
        </Link>

        <a
          href="#recovery-search"
          className={styles.secondaryButton}
        >
          <Search
            size={18}
            aria-hidden="true"
          />

          {notFoundContent.secondaryAction}
        </a>
      </div>
    </div>
  );
}