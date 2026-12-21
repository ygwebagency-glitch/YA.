import {
  MessageCircle,
} from "lucide-react";

import {
  PageAction,
} from "@/components/internal-page";

import {
  testimonialsPageContent,
} from "@/content/testimonials-page";

import styles from "../testimonials-page.module.css";

export default function ReviewEmptyState() {
  const content =
    testimonialsPageContent.empty;

  return (
    <div
      className={styles.emptyState}
      data-internal-reveal
    >
      <span className={styles.emptyIcon}>
        <MessageCircle
          size={38}
          strokeWidth={1.3}
          aria-hidden="true"
        />
      </span>

      <h2>{content.title}</h2>

      <p>{content.description}</p>

      <div className={styles.emptyActions}>
        <PageAction
          label="Explore My Work"
          href="/work"
          variant="primary"
        />

        <PageAction
          label="Development Process"
          href="/process"
          variant="secondary"
        />
      </div>
    </div>
  );
}