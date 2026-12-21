import type { HeroBadge } from "@/types/hero";

import HeroBadgeIcon from "./HeroBadgeIcon";

import styles from "./hero.module.css";

interface HeroFloatingBadgesProps {
  badges: HeroBadge[];
}

export default function HeroFloatingBadges({
  badges,
}: HeroFloatingBadgesProps) {
  const balancedBadges: HeroBadge[] = [
    ...badges.filter(
      (badge) => badge.id !== "custom-themes"
    ),
    {
      id: "custom-themes",
      label: "Custom Themes",
      icon: "code",
      verified: false,
    },
  ];

  return (
    <div
      className={styles.floatingBadges}
      role="group"
      aria-label="Development capabilities"
      data-hero-badges
    >
      {balancedBadges.map((badge) => (
        <div
          key={badge.id}
          className={styles.badgePosition}
          data-badge-id={badge.id}
          data-hero-badge
        >
          <div className={styles.badgeMotion}>
            <div className={styles.floatingBadge}>
              <span
                className={styles.badgeIcon}
                data-icon={badge.icon}
              >
                <HeroBadgeIcon icon={badge.icon} />
              </span>

              <span className={styles.badgeText}>
                <span className={styles.badgeLabel}>
                  {badge.label}
                </span>

                {badge.verified && badge.value && (
                  <span className={styles.badgeValue}>
                    {badge.value}
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
