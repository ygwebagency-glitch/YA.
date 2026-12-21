import Image from "next/image";
import { ArrowUpRight, BadgeCheck, ShoppingBag, Workflow } from "lucide-react";
import Link from "next/link";

import styles from "./homepage.module.css";

const principles = [
  {
    number: "01",
    title: "Scope before solutions",
    description: "Start with the store, marketplace context and the work that matters most.",
    icon: Workflow,
  },
  {
    number: "02",
    title: "Thoughtful by design",
    description: "Make product information and shopping journeys easier to understand.",
    icon: ShoppingBag,
  },
  {
    number: "03",
    title: "Clear, honest delivery",
    description: "Agree deliverables, constraints and review points before work begins.",
    icon: BadgeCheck,
  },
];

export default function PlatformExpertise() {
  return (
    <section className={styles.expertise} aria-labelledby="platform-expertise-heading">
      <div className={styles.container}>
        <div className={styles.platforms}>
          <div>
            <p className={styles.eyebrow}>PLATFORM EXPERTISE</p>
            <h2 id="platform-expertise-heading">Focused on the places people shop.</h2>
          </div>

          <div className={styles.platformMarks} aria-label="Shopify and eBay e-commerce platforms">
            <div className={styles.platformMark}>
              <Image src="/images/skills/shopify.svg" width={28} height={28} alt="" />
              <span>Shopify</span>
            </div>
            <span className={styles.platformDivider} aria-hidden="true" />
            <div className={`${styles.platformMark} ${styles.ebayMark}`} role="img" aria-label="eBay">
              <span className={styles.ebayLetter}>e</span>
              <span className={styles.ebayLetter}>b</span>
              <span className={styles.ebayLetter}>a</span>
              <span className={styles.ebayLetter}>y</span>
            </div>
          </div>
        </div>

        <div className={styles.principles} aria-label="How I approach e-commerce work">
          {principles.map(({ number, title, description, icon: Icon }) => (
            <article className={styles.principle} key={number}>
              <div className={styles.principleTop}>
                <span>{number}</span>
                <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <Link className={styles.textLink} href="/about">
          Meet Yousaf <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
