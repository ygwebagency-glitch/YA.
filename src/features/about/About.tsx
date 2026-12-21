import "./about-responsive.css";
import "./about-motion.css";

import { aboutContent } from "@/content/about";

import AboutMotion from "./components/AboutMotion";
import AboutHeading from "./components/AboutHeading";
import AboutPortrait from "./components/AboutPortrait";
import AboutIntroduction from "./components/AboutIntroduction";
import AboutWorkspace from "./components/AboutWorkspace";
import AboutCapabilities from "./components/AboutCapabilities";
import AboutToolkit from "./components/AboutToolkit";
import AboutResume from "./components/AboutResume";

import styles from "./about.module.css";
import layout from "./about-bento.module.css";

export default function About() {
  return (
    <AboutMotion className={styles.about}>
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <div className={styles.container}>
        <AboutHeading
          eyebrow={aboutContent.eyebrow}
          heading={aboutContent.heading}
        />

        <div className={styles.bentoGrid}>
          <AboutPortrait content={aboutContent} />

          <div className={layout.introductionColumn}>
            <AboutIntroduction
              introduction={aboutContent.introduction}
              action={aboutContent.action}
            />

            <AboutWorkspace
              image={aboutContent.images.workspace}
            />
          </div>

          <AboutCapabilities
            capabilities={aboutContent.capabilities}
          />

          <AboutToolkit
            technologies={aboutContent.technologies}
          />

          <AboutResume
            resume={aboutContent.resume}
            image={aboutContent.images.development}
          />
        </div>
      </div>
    </AboutMotion>
  );
}

