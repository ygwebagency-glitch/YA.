import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

import { skillsPractice } from "@/content/skills-page";
import styles from "../skills-page.module.css";

export default function SkillsPractice() {
  return (
    <div className={styles.practiceGrid}>
      {skillsPractice.map(category => (
        <article key={category.id} className={styles.practicePanel} data-platform={category.id} data-internal-reveal>
          <p className={styles.micro}>{category.label}</p>
          <h3>{category.title}</h3>
          <p className={styles.practiceIntro}>{category.introduction}</p>
          <ul>
            {category.capabilities.map(capability => (
              <li key={capability}><Check size={16} aria-hidden="true" /><span>{capability}</span></li>
            ))}
          </ul>
          <p className={styles.practiceNote}>{category.scopeNote}</p>
          <Link href={`/services/${category.id}`}>
            Explore {category.id === "shopify" ? "Shopify" : "eBay"} services
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}
