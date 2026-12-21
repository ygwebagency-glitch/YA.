import {
  ShoppingBag,
  Code2,
  Zap,
  Layers,
} from "lucide-react";

import type {
  SkillItem,
} from "@/types/skills";

import {
  skillsPageCategories,
} from "@/content/skills-page";

import styles from "../skills-page.module.css";

const icons = {
  ecommerce: ShoppingBag,
  frontend: Code2,
  animation: Zap,
  tools: Layers,
};

export default function SkillsOverview({
  skills,
}: {
  skills: readonly SkillItem[];
}) {
  return (
    <div className={styles.overviewGrid}>
      {skillsPageCategories.map(category => {
        const Icon = icons[category.id];

        const count = skills.filter(
          skill => skill.category === category.id
        ).length;

        if (!count) return null;

        return (
          <article
            key={category.id}
            className={styles.overviewCard}
            data-internal-reveal
          >
            <div className={styles.overviewTop}>
              <span className={styles.iconFrame}>
                <Icon
                  size={25}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>

              <span className={styles.micro}>
                {String(count).padStart(2, "0")}
                {" / TOOLS"}
              </span>
            </div>

            <h3>{category.label}</h3>

            <p>{category.description}</p>
          </article>
        );
      })}
    </div>
  );
}