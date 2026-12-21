"use client";

import type {
  SkillItem,
  SkillRow,
  SkillRowConfig,
} from "@/types/skills";

import { useSkillsMarquee } from "../hooks/useSkillsMarquee";

import SkillMarqueeRow from "./SkillMarqueeRow";
import SkillCardGrid from "./SkillCardGrid";
import SkillsMotionControl from "./SkillsMotionControl";

import styles from "./skills-marquee.module.css";

interface SkillsMarqueeProps {
  skills: SkillItem[];
  rows: SkillRowConfig[];
}

export default function SkillsMarquee({
  skills,
  rows,
}: SkillsMarqueeProps) {
  const {
    containerRef,
    paused,
    reducedMotion,
    running,
    togglePaused,
  } = useSkillsMarquee();

  const grouped: Record<SkillRow, SkillItem[]> = {
    1: [],
    2: [],
    3: [],
  };

  for (const skill of skills) {
    grouped[skill.row].push(skill);
  }

  return (
    <div
      ref={containerRef}
      className={styles.marquee}
      data-running={running}
      data-paused={paused}
      data-skills-marquee
    >
      {reducedMotion || paused ? (
        <SkillCardGrid skills={skills} />
      ) : (
        <div className={styles.rows}>
          {rows.map((row) => (
            <SkillMarqueeRow
              key={row.id}
              config={row}
              skills={grouped[row.id]}
            />
          ))}
        </div>
      )}

      <div className={styles.footer}>
        <span className={styles.signature}>
          YA. / DEVELOPMENT TOOLKIT
        </span>

        {!reducedMotion && (
          <SkillsMotionControl
            paused={paused}
            onToggle={togglePaused}
          />
        )}
      </div>
    </div>
  );
}
