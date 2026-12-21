import styles from "./work-explorer.module.css";

export default function WorkDiscovery() {
  return (
    <div
      className={styles.discovery}
      data-work-reveal
    >
      <div className={styles.discoveryContent}>
        <span className={styles.eyebrow}>
          E-COMMERCE FOCUS
        </span>

        <h3>
          Shopify &amp; eBay Portfolio
        </h3>

        <p>
          Explore Shopify storefront concepts and eBay-related
          marketplace work as it becomes available. Each
          project explains its purpose, category and scope.
        </p>

        <p className={styles.evidenceNote}>
          Concept projects and reference visuals are
          identified separately from verified client work.
        </p>
      </div>
    </div>
  );
}
