import {
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageAction,
} from "@/components/internal-page";

import {
  aboutPageContent,
} from "@/content/about-page";

import styles from "../about-page.module.css";

export default function AboutToolkit() {
  return (
    <PageSection
      id="toolkit"
      labelledBy="toolkit-heading"
      divided
    >
      <PageReveal>
        <PageSectionHeading
          id="toolkit-heading"
          eyebrow="06 / PLATFORM & TECHNOLOGY TOOLKIT"
          title="The tools behind"
          accent="the work."
          description="Platform, theme and interface tools that support Shopify storefront work and e-commerce planning."
        />

        <div className={styles.toolkitGrid}>
          {aboutPageContent.toolkit.map(group => (
            <article
              key={group.title}
              className={styles.toolkitCard}
              data-internal-reveal
            >
              <h3>{group.title}</h3>

              <ul className={styles.tags}>
                {group.technologies.map(technology => (
                  <li key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className={styles.toolkitAction}>
          <PageAction
            label="Explore My Skills"
            href="/skills"
            variant="secondary"
          />
        </div>
      </PageReveal>
    </PageSection>
  );
}
