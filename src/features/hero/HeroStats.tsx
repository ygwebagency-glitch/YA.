import AnimatedCounter from
  "@/components/motion/AnimatedCounter";

import type { HeroStat } from
  "@/content/hero-stats";

import styles from "./hero-stats.module.css";

interface HeroStatsProps {
  stats: HeroStat[];
}

export default function HeroStats({
  stats,
}: HeroStatsProps) {
  if (!stats.length) return null;

  return (
    <dl
      className={styles.stats}
      aria-label="Professional capabilities"
      data-hero-stats
    >
      {stats.map((stat) => (
        <div
          key={stat.id}
          className={styles.stat}
          data-hero-stat
        >
          <dt className={styles.label}>
            {stat.label}
          </dt>

          <dd className={styles.value}>
            {typeof stat.value === "number" ? (
              <AnimatedCounter
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
            ) : (
              stat.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
