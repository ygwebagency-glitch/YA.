import "./hero-responsive.css";
import { heroContent } from "@/content/hero";
import { heroStats } from "@/content/hero-stats";

import HeroEntrance from "./HeroEntrance";
import HeroContent from "./HeroContent";
import HeroStoreStack from "./HeroStoreStack";
import HeroFloatingBadges from "./HeroFloatingBadges";
import HeroStats from "./HeroStats";
import HeroScrollIndicator from "./HeroScrollIndicator";

import styles from "./hero.module.css";

export default function Hero() {
  return (
    <HeroEntrance className={styles.hero}>
      <div
        className={styles.background}
        aria-hidden="true"
      >
        <div className={styles.backgroundGrid} />

        <div className={styles.backgroundGlow} />

        <div className={styles.backgroundVignette} />
      </div>

      <div className={styles.container}>
        <div data-hero-content-wrapper>
          <HeroContent content={heroContent} />
        </div>

        <HeroFloatingBadges
          badges={heroContent.badges}
        />

        <div className={styles.heroShowcase}>
          <div
            className={styles.heroStoreArea}
            data-hero-store-area
          >
            <HeroStoreStack
              stores={heroContent.stores}
            />
          </div>

          <div className={styles.heroStatsArea}>
            <HeroStats stats={heroStats} />
          </div>
        </div>

        <HeroScrollIndicator />
      </div>
    </HeroEntrance>
  );
}

