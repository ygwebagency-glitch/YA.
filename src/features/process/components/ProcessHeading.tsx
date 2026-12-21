import styles from "../compact-process.module.css";

export default function ProcessHeading() {
  return (
    <header
      className={styles.heading}
      data-process-reveal
    >
      <div>
        <p className={styles.eyebrow}>
          <span className={styles.dot} />
          05 / DEVELOPMENT PROCESS
        </p>

        <h2
          id="process-heading"
          className={styles.title}
        >
          From idea to{" "}
          <span>impact.</span>
        </h2>
      </div>

      <p className={styles.introduction}>
        A clear development journey from business
        requirements to a carefully prepared website launch.
      </p>
    </header>
  );
}