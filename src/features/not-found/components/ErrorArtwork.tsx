import styles from "../not-found.module.css";

export default function ErrorArtwork() {
  return (
    <div
      className={styles.artwork}
      aria-hidden="true"
    >
      <div className={styles.grid} />

      <div className={styles.spotlight} />

      <div className={styles.orbitOuter}>
        <span />
      </div>

      <div className={styles.orbitInner}>
        <span />
      </div>

      <div className={styles.coordinates}>
        <span>YA. / NAVIGATION</span>
        <span>STATUS / 404</span>
      </div>

      <div className={styles.errorNumber}>
        404
      </div>

      <div className={styles.artworkFooter}>
        <span>DESTINATION UNAVAILABLE</span>

        <span className={styles.signal}>
          <i />
          RECOVERY AVAILABLE
        </span>
      </div>
    </div>
  );
}