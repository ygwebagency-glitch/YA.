import Link from "next/link";

import {
  ArrowUpRight,
  Code2,
  ShoppingBag,
  Layers3,
} from "lucide-react";

import styles from "./skills-discovery.module.css";

const capabilities = [
  {
    id: "shopify",
    title: "Shopify Development",
    description:
      "Custom Liquid sections, storefront customization and responsive ecommerce theme development.",
    icon: ShoppingBag,
  },
  {
    id: "web",
    title: "eBay Marketplace Operations",
    description:
      "Listing quality and seller workflows scoped around the eBay marketplace and current platform requirements.",
    icon: Code2,
  },
  {
    id: "motion",
    title: "Interactive Experiences",
    description:
      "GSAP animations, responsive layouts and coordinated interactions designed around usability.",
    icon: Layers3,
  },
];

export default function SkillsCapabilities() {
  return (
    <div
      className={styles.discovery}
      data-skills-reveal
    >
      <div className={styles.header}>
        <div className={styles.headingGroup}>
          <span className={styles.eyebrow}>
            TECHNOLOGY IN PRACTICE
          </span>

          <h3 className={styles.heading}>
            E-commerce skills in practice.
          </h3>
        </div>

        <Link
          href="/#services"
          className={styles.link}
          data-cursor="hover"
        >
          Explore e-commerce services

          <ArrowUpRight
            size={15}
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className={styles.grid}>
        {capabilities.map((capability) => {
          const Icon = capability.icon;

          return (
            <article
              key={capability.id}
              className={styles.capability}
            >
              <span className={styles.icon}>
                <Icon
                  size={20}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>

              <h4 className={styles.title}>
                {capability.title}
              </h4>

              <p className={styles.description}>
                {capability.description}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
