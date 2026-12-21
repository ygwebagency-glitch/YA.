import Link from "next/link";

import {
  Store,
  Sparkles,
  ShoppingCart,
  ArrowUpRight,
} from "lucide-react";

import {
  skillsApplications,
} from "@/content/skills-page";

import styles from "../skills-page.module.css";

const icons = {
  shopify: Store,
  ebay: ShoppingCart,
  motion: Sparkles,
};

export default function SkillsApplications() {
  return (
    <div className={styles.applications}>
      {skillsApplications.map(item => {
        const Icon = icons[item.id];

        return (
          <article
            key={item.id}
            className={styles.applicationCard}
            data-internal-reveal
          >
            <div className={styles.applicationIcon}>
              <Icon
                size={32}
                strokeWidth={1.4}
                aria-hidden="true"
              />

              <span className={styles.micro}>
                / {item.number}
              </span>
            </div>

            <div className={styles.applicationContent}>
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <ul className={styles.tags}>
                {item.technologies.map(technology => (
                  <li key={technology}>
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={item.href}
              className={styles.applicationLink}
            >
              {item.linkLabel}

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
