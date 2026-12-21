
import styles from "./preloader.module.css";

export default function PreloaderLogo() {
  return (
    <div
      className={styles.logoGroup}
      data-preloader-logo
    >
      <div className={styles.logo}>
        YA<span>.</span>
      </div>

      <p className={styles.logoCaption}>
        Loading Experience
      </p>
    </div>
  );
}
