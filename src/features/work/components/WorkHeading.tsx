import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type {
  WorkContentData,
} from "@/types/projects";

import styles from "./work-heading.module.css";

type WorkHeadingProps = Pick<
  WorkContentData,
  "eyebrow" | "heading" | "description" | "action"
>;

export default function WorkHeading({
  eyebrow,
  heading,
  description,
  action,
}: WorkHeadingProps) {
  return (
    <header
      className={styles.heading}
      data-work-heading
    >
      <div
        className={styles.topRow}
        data-work-reveal
      >
        <span className={styles.eyebrow}>
          <span
            className={styles.eyebrowDot}
            aria-hidden="true"
          />

          {eyebrow}
        </span>

        <span
          className={styles.signature}
          aria-hidden="true"
        >
          YA. / PROJECTS
        </span>
      </div>

      <h2
        id="work-heading"
        className={styles.title}
      >
        <span
          className={styles.titleLine}
          data-work-heading-line
        >
          {heading.firstLine}
        </span>

        <span
          className={styles.accentLine}
          data-work-heading-line
        >
          {heading.accent}
        </span>
      </h2>

      <div
        className={styles.bottomRow}
        data-work-reveal
      >
        <p className={styles.description}>
          {description}
        </p>

        <Link
          href={action.href}
          className={styles.action}
          data-cursor="hover"
        >
          <span>{action.label}</span>

          <ArrowUpRight
            size={17}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </Link>
      </div>

      <div
        className={styles.divider}
        aria-hidden="true"
      />
    </header>
  );
}
