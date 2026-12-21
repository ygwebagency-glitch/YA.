import { ArrowUpRight } from "lucide-react";

import {
  PageSection,
  PageSectionHeading,
  PageReveal,
} from "@/components/internal-page";

import {
  aboutPageContent,
} from "@/content/about-page";

import styles from "../about-page.module.css";

export default function AboutBiography() {
  const { biography } = aboutPageContent;

  return (
    <PageSection
      id="biography"
      labelledBy="biography-heading"
    >
      <PageReveal>
        <div className={styles.biographyGrid}>
          <div>
            <PageSectionHeading
              id="biography-heading"
              eyebrow="02 / PROFESSIONAL IDENTITY"
              title={biography.title}
            />

            <div
              className={styles.biographyText}
              data-internal-reveal
            >
              {biography.paragraphs.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside
            className={styles.capabilities}
            aria-labelledby="capabilities-heading"
            data-internal-reveal
          >
            <p className={styles.microLabel}>
              WHAT I DO
            </p>

            <h3 id="capabilities-heading">
              Areas of expertise
            </h3>

            <ul>
              {biography.capabilities.map(item => (
                <li key={item}>
                  <span>{item}</span>

                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </PageReveal>
    </PageSection>
  );
}