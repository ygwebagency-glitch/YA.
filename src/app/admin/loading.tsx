import styles from "@/features/admin/auth/states.module.css";

export default function AdminLoading() {
  return (
    <main
      className={styles.state}
      aria-busy="true"
    >
      <section
        className={styles.panel}
        role="status"
      >
        <div className={styles.logo}>YA.</div>

        <h1>Preparing your workspace</h1>

        <p>Please wait a moment.</p>

        <div
          className={styles.progress}
          aria-hidden="true"
        />
      </section>
    </main>
  );
}