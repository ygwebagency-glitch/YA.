import styles from "./before-after.module.css";

interface ComparisonLabelsProps {
  verified: boolean;
}

export default function ComparisonLabels({
  verified,
}: ComparisonLabelsProps) {
  return (
    <div
      className={styles.labels}
      aria-hidden="true"
    >
      <span className={styles.beforeLabel}>
        {verified ? "Before" : "Reference A"}
      </span>

      <span className={styles.afterLabel}>
        {verified ? "After" : "Reference B"}
      </span>
    </div>
  );
}
