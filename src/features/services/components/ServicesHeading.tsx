import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServicesContentData } from "@/types/services";
import styles from "./services-heading.module.css";

interface ServicesHeadingProps {
  eyebrow: string;
  heading: ServicesContentData["heading"];
  description: string;
  action: ServicesContentData["action"];
}

export default function ServicesHeading({
  eyebrow,
  heading,
  description,
  action,
}: ServicesHeadingProps) {
  return (
    <header className={styles.header} data-services-heading>
      <div className={styles.topRow} data-services-reveal>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>

        <span className={styles.sectionSignature}>
          YA. / SERVICES
        </span>
      </div>

      <h2 id="services-heading" className={styles.heading}>
        <span
          className={styles.headingLine}
          data-services-heading-line
        >
          {heading.firstLine}
        </span>

        <span
          className={styles.headingAccent}
          data-services-heading-line
        >
          {heading.accent}
        </span>
      </h2>

      <div className={styles.bottomRow} data-services-reveal>
        <p className={styles.description}>{description}</p>

        <Link
          href={action.href}
          className={styles.action}
          data-cursor="hover"
        >
          <span>{action.label}</span>

          <span className={styles.actionIcon}>
            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>

      <div className={styles.divider} aria-hidden="true" />
    </header>
  );
}
