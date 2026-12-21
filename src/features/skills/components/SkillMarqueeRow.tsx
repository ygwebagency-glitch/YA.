"use client";

import type { CSSProperties } from "react";

import type {
  SkillItem,
  SkillRowConfig,
} from "@/types/skills";

import SkillCard from "./SkillCard";

import styles from "./skills-marquee.module.css";

interface SkillMarqueeRowProps {
  skills: SkillItem[];
  config: SkillRowConfig;
}

export default function SkillMarqueeRow({
  skills,
  config,
}: SkillMarqueeRowProps) {
  if (skills.length === 0) return null;

  const rowStyle = {
    "--marquee-duration": `${config.duration}s`,
  } as CSSProperties;

  return (
    <div
      className={styles.viewport}
      data-direction={config.direction}
      style={rowStyle}
      data-skills-marquee-row
    >
      <div className={styles.track}>
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            className={styles.group}
            aria-hidden={
              groupIndex === 1 ? true : undefined
            }
          >
            {[0, 1, 2].map((repeatIndex) => (
              <div
                key={repeatIndex}
                className={styles.collection}
                aria-hidden={
                  groupIndex > 0 || repeatIndex > 0
                    ? true
                    : undefined
                }
              >
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className={styles.item}
                  >
                    <SkillCard
                      skill={skill}
                      decorative={
                        groupIndex > 0 ||
                        repeatIndex > 0
                      }
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}