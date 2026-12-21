import type { SkillItem } from "@/types/skills";

import SkillCard from "./SkillCard";

import styles from "./skill-card-grid.module.css";

interface SkillCardGridProps {
  skills: SkillItem[];
}

export default function SkillCardGrid({
  skills,
}: SkillCardGridProps) {
  if (skills.length === 0) {
    return (
      <p className={styles.empty} role="status">
        No technologies found.
      </p>
    );
  }

  return (
    <ul
      className={styles.grid}
      aria-label="Development technologies"
      data-skills-grid
    >
      {skills.map((skill) => (
        <li key={skill.id}>
          <SkillCard skill={skill} />
        </li>
      ))}
    </ul>
  );
}