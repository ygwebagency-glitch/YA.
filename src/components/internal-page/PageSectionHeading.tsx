import styles from "./internal-page.module.css";

interface PageSectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
}

export default function PageSectionHeading({
  id,
  eyebrow,
  title,
  accent,
  description,
  align = "left",
}: PageSectionHeadingProps) {
  return (
    <header
      className={[
        styles.sectionHeading,
        align === "center"
          ? styles.headingCentered
          : "",
      ].filter(Boolean).join(" ")}
      data-internal-reveal
    >
      {eyebrow && (
        <p className={styles.eyebrow}>
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className={styles.sectionTitle}
      >
        {title}

        {accent && (
          <span className={styles.gradientText}>
            {" "}{accent}
          </span>
        )}
      </h2>

      {description && (
        <p className={styles.sectionDescription}>
          {description}
        </p>
      )}
    </header>
  );
}