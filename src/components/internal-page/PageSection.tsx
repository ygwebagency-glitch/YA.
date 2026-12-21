import type { ReactNode } from "react";

import styles from "./internal-page.module.css";

interface PageSectionProps {
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  className?: string;
  spacing?: "compact" | "normal" | "large";
  divided?: boolean;
}

export default function PageSection({
  children,
  id,
  labelledBy,
  className,
  spacing = "normal",
  divided = false,
}: PageSectionProps) {
  const spacingClass = {
    compact: styles.sectionCompact,
    normal: styles.sectionNormal,
    large: styles.sectionLarge,
  }[spacing];

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={[
        styles.section,
        spacingClass,
        divided ? styles.sectionDivided : "",
        className,
      ].filter(Boolean).join(" ")}
    >
      <div className={styles.container}>
        {children}
      </div>
    </section>
  );
}