import {
  PageShell,
  PageHero,
  PageSection,
  PageSectionHeading,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import {
  aboutPageContent,
} from "@/content/about-page";

import AboutPortrait from "./components/AboutPortrait";
import AboutBiography from "./components/AboutBiography";
import AboutValues from "./components/AboutValues";
import AboutJourney from "./components/AboutJourney";
import AboutToolkit from "./components/AboutToolkit";
import AboutPlatformFocus from "./components/AboutPlatformFocus";
import styles from "./about-page.module.css";

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        content={aboutPageContent.hero}
        titleClassName={styles.aboutHeroTitle}
        breakAfterTitle
        breadcrumbs={[
          { label: "About" },
        ]}
        artwork={<AboutPortrait />}
      />

      <AboutBiography />

      <AboutPlatformFocus />

      <AboutValues />

      <PageSection
        id="journey"
        labelledBy="journey-heading"
        divided
      >
        <PageReveal>
          <PageSectionHeading
            id="journey-heading"
            eyebrow="05 / PROFESSIONAL FOCUS"
            title="Built through"
            accent="curiosity."
            description="Explore the platform-specific work and e-commerce principles that shape my approach."
          />

          <div data-internal-reveal>
            <AboutJourney
              items={aboutPageContent.journey}
            />
          </div>
        </PageReveal>
      </PageSection>

      <AboutToolkit />

      <PageCTA
        id="about-contact"
        title="Let's create something meaningful."
        description="Have a Shopify store or eBay marketplace requirement? Share the business context and we can discuss a suitable, clearly scoped next step."
      />
    </PageShell>
  );
}
