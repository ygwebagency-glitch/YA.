import styles from "../article.module.css";

export default function ArticleLoading() {
  return (
    <main
      className={styles.loading}
      aria-busy="true"
      aria-label="Loading article"
    >
      <span className={styles.micro}>
        YA. / INSIGHTS
      </span>

      <div className={styles.skeletonTitle} />

      <div className={styles.skeletonLine} />

      <div className={styles.skeletonImage} />

      <p role="status">
        Loading article...
      </p>
    </main>
  );
}