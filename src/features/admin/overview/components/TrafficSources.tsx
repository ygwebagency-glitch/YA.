import { Globe2 } from "lucide-react";
import styles from "../overview.module.css";

export function TrafficSources() {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2>Traffic sources</h2>
          <p>How visitors discover your website</p>
        </div>

        <Globe2 size={20} />
      </div>

      <div className={styles.trafficBody}>
        <div
          className={styles.emptyDonut}
          aria-hidden="true"
        >
          <strong>&mdash;</strong>
          <small>Visitors</small>
        </div>

        <div className={styles.sourceList}>
          {[
            "Organic search",
            "Direct traffic",
            "Social media",
            "Referral traffic",
            "AI referrals",
          ].map(source => (
            <div key={source}>
              <span>{source}</span>
              <strong>&mdash;</strong>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.panelFooter}>
        <span>Source: Website analytics</span>
        <span>Unavailable</span>
      </div>
    </section>
  );
}