import Link from "next/link";

import { ArrowUpRight, Asterisk } from "lucide-react";

import type { AboutContentData } from "@/types/about";

import baseStyles from "../about.module.css";
import styles from "./about-introduction.module.css";

interface AboutIntroductionProps {
  introduction: AboutContentData["introduction"];
  action: AboutContentData["action"];
}

export default function AboutIntroduction({
  introduction,
  action,
}: AboutIntroductionProps) {
  return (
    <article
      className={`${baseStyles.card} ${styles.introduction}`}
      data-about-reveal
    >
      <div
        className={styles.cardGlow}
        aria-hidden="true"
      />

      <div className={styles.cardHeader}>
        <span className={styles.cardEyebrow}>
          {introduction.eyebrow}
        </span>

        <span
          className={styles.signatureIcon}
          aria-hidden="true"
        >
          <Asterisk strokeWidth={1.3} />
        </span>
      </div>

      <h3 className={styles.title}>
        {introduction.title}
      </h3>

      <div className={styles.description}>
        {introduction.paragraphs.map((paragraph) => (
          <p key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className={styles.cardFooter}>
        <Link
          href={action.href}
          className={styles.aboutLink}
          data-cursor="hover"
        >
          <span>{action.label}</span>

          <span className={styles.arrowCircle}>
            <ArrowUpRight
              size={20}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </article>
  );
}
