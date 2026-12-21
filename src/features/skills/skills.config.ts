export const skillsConfig = {
  layout: {
    maxWidth: 1264,
    desktopGap: 24,
    tabletGap: 18,
    mobileGap: 12,
  },

  card: {
    desktopWidth: 220,
    desktopHeight: 176,

    tabletWidth: 190,
    tabletHeight: 164,

    mobileWidth: 156,
    mobileHeight: 150,

    radius: 18,
    iconSize: 48,
    mobileIconSize: 36,
  },

  marquee: {
    rows: 3,
    gap: 16,
    pauseOnHover: true,
    pauseOnFocus: true,
    pauseOutsideViewport: true,
    respectReducedMotion: true,
  },

  flip: {
    duration: 0.55,
    perspective: 1000,
    ease: "power2.inOut",
  },

  animation: {
    headingDuration: 0.85,
    revealDuration: 0.7,
    distance: 24,
    stagger: 0.08,
    replay: true,
  },

  accessibility: {
    keyboardInteraction: true,
    touchInteraction: true,
    motionToggle: true,
    minimumTouchTarget: 44,
  },
} as const;
