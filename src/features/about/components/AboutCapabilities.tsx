import {
  Code2,
  Smartphone,
  Zap,
  PenTool,
} from "lucide-react";

import type {
  AboutCapability,
  AboutCapabilityIcon,
} from "@/types/about";

import baseStyles from "../about.module.css";
import styles from "./about-capabilities.module.css";

interface AboutCapabilitiesProps {
  capabilities: AboutCapability[];
}

const capabilityIcons = {
  code: Code2,
  responsive: Smartphone,
  performance: Zap,
  design: PenTool,
} satisfies Record<AboutCapabilityIcon, typeof Code2>;

export default function AboutCapabilities({
  capabilities,
}: AboutCapabilitiesProps) {
  if (!capabilities.length) {
    return null;
  }

  return (
    <div className={styles.capabilitiesSection}>
      <div
        className={styles.groupHeading}
        data-about-reveal
      >
        <span className={styles.groupEyebrow}>
          My development approach
        </span>

        <span
          className={styles.headingLine}
          aria-hidden="true"
        />
      </div>

      <div className={styles.capabilityGrid}>
        {capabilities.map((capability, index) => {
          const Icon = capabilityIcons[capability.icon];

          return (
            <article
              key={capability.id}
              className={`${baseStyles.card} ${styles.capabilityCard}`}
              data-about-reveal
            >
              <div className={styles.capabilityHeader}>
                <span className={styles.capabilityIcon}>
                  <Icon
                    size={23}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>

                <span
                  className={styles.capabilityNumber}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className={styles.capabilityTitle}>
                {capability.title}
              </h3>

              <p className={styles.capabilityDescription}>
                {capability.description}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
