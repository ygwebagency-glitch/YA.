import { Check } from "lucide-react";

import styles from "./service-card.module.css";

interface ServiceCardFeaturesProps {
  features: string[];
}

export default function ServiceCardFeatures({
  features,
}: ServiceCardFeaturesProps) {
  if (features.length === 0) {
    return null;
  }

  return (
    <div className={styles.features}>
      <span className={styles.groupLabel}>
        WHAT IS INCLUDED
      </span>

      <ul className={styles.featuresGrid}>
        {features.map((feature, index) => (
          <li
            key={`${feature}-${index}`}
            className={styles.featureItem}
          >
            <span
              className={styles.featureIcon}
              aria-hidden="true"
            >
              <Check size={13} strokeWidth={2} />
            </span>

            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
