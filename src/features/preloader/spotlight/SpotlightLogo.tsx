import { spotlightConfig } from "./spotlight.config";
import styles from "./spotlight.module.css";

export default function SpotlightLogo() {
  const { letters, accent } = spotlightConfig.brand;

  return (
    <div
      className={styles.logoWrapper}
      data-spotlight-logo
      aria-hidden="true"
    >
      <div className={styles.logoBase}>
        {letters}
        <span className={styles.logoBaseAccent}>
          {accent}
        </span>
      </div>

      <div
        className={styles.logoHighlight}
        data-spotlight-highlight
      >
        {letters}
        <span className={styles.logoAccent}>
          {accent}
        </span>
      </div>
    </div>
  );
}