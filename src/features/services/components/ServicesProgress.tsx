import styles from "./services-navigation.module.css";

interface ServicesProgressProps {
  activeIndex: number;
  total: number;
}

export default function ServicesProgress({
  activeIndex,
  total,
}: ServicesProgressProps) {
  const current =
    total > 0
      ? Math.min(total, Math.max(1, activeIndex + 1))
      : 0;

  const progress =
    total > 0 ? (current / total) * 100 : 0;

  const formatNumber = (value: number) =>
    String(value).padStart(2, "0");

  return (
    <div className={styles.progress}>
      <div className={styles.progressHeader}>
        <span className={styles.progressLabel}>
          EXPLORE MY EXPERTISE
        </span>

        <span className={styles.progressCount}>
          <span className={styles.currentNumber}>
            {formatNumber(current)}
          </span>

          <span className={styles.progressSlash}>/</span>

          <span>{formatNumber(total)}</span>
        </span>
      </div>

      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-label="Service position"
        aria-valuemin={0}
        aria-valuemax={Math.max(1, total)}
        aria-valuenow={current}
      >
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
