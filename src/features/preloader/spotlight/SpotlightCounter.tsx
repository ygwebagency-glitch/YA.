import { spotlightConfig } from "./spotlight.config";
import styles from "./spotlight.module.css";

export default function SpotlightCounter() {
  return (
    <div
      className={styles.counterWrapper}
      data-spotlight-counter-wrapper
      aria-hidden="true"
    >
      <span
        className={styles.counterValue}
        data-spotlight-counter
      >
        {spotlightConfig.counter.start}
      </span>

      <span className={styles.counterPercentage}>
        %
      </span>
    </div>
  );
}