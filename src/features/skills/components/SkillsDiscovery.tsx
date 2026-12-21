import { skillsContent } from "@/content/skills";

import styles from "./skills-discovery.module.css";

export default function SkillsDiscovery() {
  const content = skillsContent.discovery;

  return (
    <div
      className={styles.discovery}
      data-skills-reveal
    >
      <span className={styles.eyebrow}>
        {content.eyebrow}
      </span>

      <h3 className={styles.heading}>
        {content.heading}
      </h3>

      <p className={styles.description}>
        {content.description}
      </p>
    </div>
  );
}
