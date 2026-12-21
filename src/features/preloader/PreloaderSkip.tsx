
import styles from "./preloader.module.css";

interface PreloaderSkipProps {
  onSkip: () => void;
}

export default function PreloaderSkip({
  onSkip,
}: PreloaderSkipProps) {
  return (
    <button
      type="button"
      className={styles.skipButton}
      onClick={onSkip}
      aria-label="Skip introduction"
      title="Skip introduction"
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <circle
          className={styles.skipOuterRing}
          cx="32"
          cy="32"
          r="28"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        <circle
          cx="32"
          cy="32"
          r="22"
          stroke="currentColor"
          strokeWidth="0.7"
        />

        <path
          d="M32 23V41M25 34L32 41L39 34"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
