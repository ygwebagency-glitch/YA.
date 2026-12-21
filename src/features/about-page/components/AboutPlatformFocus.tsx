import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

import { PageReveal, PageSection, PageSectionHeading } from "@/components/internal-page";
import { aboutPageContent } from "@/content/about-page";
import styles from "../about-page.module.css";

export default function AboutPlatformFocus() {
  return (
    <PageSection id="platform-expertise" labelledBy="platform-expertise-heading" divided>
      <PageReveal>
        <PageSectionHeading
          id="platform-expertise-heading"
          eyebrow="03 / E-COMMERCE EXPERTISE"
          title="Two platforms."
          accent="One considered approach."
          description="Platform knowledge is applied to the business context, the available information and the work agreed together."
        />
        <div className={styles.platformGrid}>
          {aboutPageContent.platformFocus.map((platform, index) => (
            <article key={platform.id} className={styles.platformCard} data-platform={platform.id} data-internal-reveal>
              <p className={styles.microLabel}>{platform.label}</p>
              <h3>{platform.title}</h3>
              <p className={styles.platformDescription}>{platform.description}</p>
              <ul>
                {platform.capabilities.map(item => (
                  <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <p className={styles.platformNote}>{platform.note}</p>
              <Link href={index === 0 ? "/services/shopify" : "/services/ebay"}>
                Explore {platform.id === "shopify" ? "Shopify" : "eBay"} services
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </PageReveal>
    </PageSection>
  );
}
