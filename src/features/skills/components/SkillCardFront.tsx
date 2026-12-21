import { RotateCw } from "lucide-react";

import type { SkillItem } from "@/types/skills";

import SkillLogo from "./SkillLogo";

import styles from "./skill-card.module.css";

interface SkillCardFrontProps {
  skill: SkillItem;
}

export default function SkillCardFront({
  skill,
}: SkillCardFrontProps) {
  return (
    <span
      className={`${styles.face} ${styles.front}`}
      aria-hidden="true"
    >
      <span className={styles.topRow}>
        <span className={styles.index}>
          {String(skill.order).padStart(2, "0")}
          {" / TECH"}
        </span>

        <RotateCw
          size={13}
          strokeWidth={1.6}
          className={styles.rotateIcon}
        />
      </span>

      <span className={styles.identity}>
        <SkillLogo skill={skill} />

        <span className={styles.name}>
          {skill.name}
        </span>

        <span className={styles.category}>
          {skill.categoryLabel}
        </span>
      </span>

      <span className={styles.frontFooter}>
        <span className={styles.footerDot} />

        Explore technology
      </span>
    </span>
  );
}
