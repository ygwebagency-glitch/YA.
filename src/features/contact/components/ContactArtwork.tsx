import styles from "../contact-cta.module.css";

export default function ContactArtwork() {
  return (
    <div
      className={styles.artwork}
      aria-hidden="true"
    >
      <div className={styles.glow} />

      <svg
        viewBox="0 0 1200 440"
        preserveAspectRatio="xMidYMid slice"
        className={styles.curves}
        focusable="false"
        fill="none"
      >
        <g className={styles.curveGroup}>
          {Array.from(
            { length: 12 },
            (_, index) => (
              <path
                key={index}
                d={
                  `M -100 ${310 + index * 12} ` +
                  `C 260 ${-130 + index * 14}, ` +
                  `740 ${610 - index * 12}, ` +
                  `1300 ${40 + index * 15}`
                }
                stroke="currentColor"
                strokeWidth="1"
                opacity={0.12 + index * 0.025}
              />
            )
          )}
        </g>
      </svg>

      <div className={styles.artworkFade} />
    </div>
  );
}