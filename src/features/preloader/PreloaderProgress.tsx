
import styles from "./preloader.module.css";

export default function PreloaderProgress() {
  return (
    <div
      className={styles.progressTrack}
      aria-hidden="true"
    >
      <div
        className={styles.progressFill}
        data-preloader-progress
      />

      <div
        className={styles.progressLight}
        data-preloader-light
      />
    </div>
  );
}
