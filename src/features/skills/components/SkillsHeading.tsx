import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type {
  SkillsContentData,
} from "@/types/skills";

import styles from "./skills-heading.module.css";

type SkillsHeadingProps = Pick<
  SkillsContentData,
  "eyebrow" | "heading" | "description" | "action"
>;

export default function SkillsHeading({
  eyebrow,
  heading,
  description,
  action,
}: SkillsHeadingProps) {
  return (
    <header
      className={styles.heading}
      data-skills-heading
    >
      <div
        className={styles.topRow}
        data-skills-reveal
      >
        <div className={styles.eyebrow}>
          <span
            className={styles.indicator}
            aria-hidden="true"
          />

          <span>{eyebrow}</span>
        </div>

        <span className={styles.signature}>
          YA. / TOOLKIT
        </span>
      </div>

      <h2
        id="skills-heading"
        className={styles.title}
      >
        <span
          className={styles.titleLine}
          data-skills-heading-line
        >
          {heading.firstLine}
        </span>

        <span
          className={styles.accentLine}
          data-skills-heading-line
        >
          {heading.accent}
        </span>
      </h2>

      <div
        className={styles.bottomRow}
        data-skills-reveal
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
