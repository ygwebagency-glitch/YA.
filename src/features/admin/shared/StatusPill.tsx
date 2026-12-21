import styles from "./management.module.css";

export type StatusTone =
  | "neutral"
  | "success"
  | "warning"
  | "danger";

export function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: StatusTone;
}) {
  return (
    <span
      className={styles.status}
      data-tone={tone}
    >
      <span aria-hidden="true" />
      {label}
    </span>
  );
}