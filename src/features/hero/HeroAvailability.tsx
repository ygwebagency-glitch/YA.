import styles from "./hero.module.css";

interface HeroAvailabilityProps {
  label: string;
  active: boolean;
}

export default function HeroAvailability({
  label,
  active,
}: HeroAvailabilityProps) {
  if (!active) return null;

  return (
    <div
      className={styles.availability}
      data-hero-reveal data-hero-availability
    >
      <span
        className={styles.availabilityIndicator}
        aria-hidden="true"
      >
        <span className={styles.availabilityPulse} />
        <span className={styles.availabilityDot} />
      </span>

      <span className={styles.availabilityLabel}>
        {label}
      </span>
    </div>
  );
}
