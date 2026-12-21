import {
  Code2,
  Fingerprint,
  Gauge,
  Handshake,
} from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import {
  aboutPageContent,
} from "@/content/about-page";

import styles from "../about-page.module.css";

const icons = {
  code: Code2,
  design: Fingerprint,
  performance: Gauge,
  communication: Handshake,
};

export default function AboutValues() {
  return (
    <PageSection
      id="values"
      labelledBy="values-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="values-heading"
          eyebrow="04 / WHY WORK WITH ME"
          title="Clear expectations."
          accent="Considered e-commerce work."
          description="A practical, transparent way to approach Shopify and eBay requirements from first discussion through handoff."
        />

        <div className={styles.valuesGrid}>
          {aboutPageContent.values.map((value, index) => {
            const Icon = icons[value.icon];

            return (
              <article
                key={value.id}
                className={styles.valueCard}
                data-internal-reveal
              >
                <div className={styles.valueTop}>
                  <span className={styles.valueIcon}>
                    <Icon
                      size={25}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>

                  <span className={styles.microLabel}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </PageReveal>
    </PageSection>
  );
}
